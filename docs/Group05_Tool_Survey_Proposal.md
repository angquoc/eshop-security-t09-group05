# Tool Survey & Proposal — Stage S1

**Môn học:** CS423 / CSC13003 – Software Testing (AI-augmented · 2026)<br>
**Chủ đề:** T09 Security Testing (DAST/SAST)<br>
**Nhóm:** Nhóm 05<br>
**Thành viên:**

| MSSV | Họ và tên |
| --- | --- |
| 23120017 | Trần Thanh An |
| 23120046 | Hồ Thùy Hương |
| 23120061 | Nguyễn Thị Ánh Ngọc |

**SUT (ứng dụng thử nghiệm):** EShop<br>
**Ngày nộp:** 2026-10-02

---

## 1. Phạm vi chủ đề

Chủ đề T09 tập trung vào **kiểm thử bảo mật** theo hai hướng bổ sung cho nhau:

- **SAST (Static Application Security Testing):** Phân tích **mã nguồn tĩnh** (không chạy ứng dụng) để phát hiện các mẫu code rủi ro — **hướng chính** của nhóm.
- **DAST (Dynamic Application Security Testing):** Quét **ứng dụng đang chạy** qua HTTP theo kiểu hộp đen — nhóm phủ ở **mức baseline** cộng một đoạn demo ngắn.

## 2. Công cụ ứng viên

Vì chủ đề là **DAST/SAST**, nhóm phủ cả hai nửa: một công cụ SAST + một công cụ DAST (truyền thống), ghép với một AI độc lập, kèm một backup:

| Vai trò | Công cụ | Vì sao chọn |
| --- | --- | --- |
| **Truyền thống — SAST (chính)** | **Semgrep CE** | SAST nhẹ, chạy local/offline, ruleset OWASP Top 10 (`p/owasp-top-ten`); quét thẳng mã nguồn EShop |
| **Truyền thống — DAST** | **OWASP ZAP** | DAST mã nguồn mở; phủ nửa động của đề tài (baseline scan + demo nhẹ Zest/Fuzzer) |
| **AI (chính)** | **Claude** | AI độc lập: nhận output (JSON/SARIF) của *mọi* tool để triage, viết PoC, gợi ý fix & sinh custom rule |
| **AI (tích hợp — tham khảo)** | **Semgrep Multimodal** (trước là *Assistant*, đổi tên 19/03/2026) | AI gắn trong Semgrep: auto-triage + autofix. Hạn chế: cần AppSec Platform + kết nối SCM, chỉ 60 AI credits/tháng |
| **Backup** | **Snyk Code (DeepCode AI)** | SAST dùng ML + autofix; thay thế nếu hướng Semgrep gặp trục trặc |

## 3. Ma trận so sánh (5 tiêu chí)

| Công cụ | Chi phí (Cost) | Độ khó học (Learning curve) | Độ phù hợp EShop (EShop fit) | Khả năng AI (AI ability) | Cộng đồng (Community) |
| --- | --- | --- | --- | --- | --- |
| **Semgrep CE** | Free (OSS) | Thấp | **Cao** (hợp code EShop; CE chỉ phân tích trong từng file) | — (truyền thống) | Lớn |
| **Claude** | Free tier (giới hạn lượt/ngày) | Thấp | **Cao** (nhận JSON mọi tool; dựng PoC/fix/rule) | **Cao** (độc lập, tái sử dụng) | Rất lớn |
| **OWASP ZAP** | Free (OSS) | Cao | Trung bình (dễ bỏ sót DOM-XSS, cấu hình auth JWT khó) | Qua AI ngoài (Claude) | Rất lớn |
| Semgrep Multimodal | Free: 60 AI credits/tháng, ≤10 repo, ≤10 contributor | Trung bình (cần platform + SCM) | Cao (nhưng chạy trên cloud, không local) | Cao (tích hợp) | Lớn |
| Snyk Code | Free tier | Thấp - Trung bình | Cao | Cao (ML) | Lớn |

## 4. Lựa chọn (Pick) + lý do

**Công cụ chọn: Semgrep CE (SAST) + OWASP ZAP (DAST) làm phần truyền thống, ghép với Claude làm AI chính. Semgrep Multimodal: khảo sát + demo tích hợp nếu kịp. Backup: Snyk Code.**

1. **Phần SAST core nhẹ, chạy được local/offline:** Semgrep CE quét thẳng mã nguồn, không phải dựng toàn bộ EShop; cài nhanh, quét vài giây. Muốn offline hoàn toàn chỉ cần **lưu ruleset thành file local và chạy `--metrics=off`**. Phần DAST (ZAP) cần EShop chạy nhưng chỉ ở mức baseline.
2. **Phủ cả hai nửa DAST/SAST và bắt trúng lỗ hổng EShop:** Lỗ hổng chính của EShop nằm ở mã nguồn tĩnh (nối chuỗi SQL, khóa bí mật hardcode, **mật khẩu lưu plaintext** (brief ghi "weak hashing" nhưng code thực tế không băm) và `dangerouslySetInnerHTML`). SQLi nằm gọn trong một hàm nên Semgrep CE (single-file) vẫn bắt được; ZAP phủ góc động. Kết quả Semgrep deterministic, lặp lại được.
3. **AI độc lập, tổng quát hóa & tái sử dụng:** Claude nhận output (JSON/SARIF) của **cả Semgrep lẫn ZAP** qua **một prompt template cố định** để triage, dựng PoC, gợi ý fix và sinh custom rule, không lệ thuộc platform/SCM hay giới hạn 60 credits. (Semgrep Multimodal là lựa chọn AI *tích hợp* để đối chiếu; demo ngắn nếu set up kịp.)

## 5. Từ khóa & chức năng dự kiến demo trên EShop (SUT)

**Từ khóa / lý thuyết sẽ trình bày:**

- **Lõi (trình bày kỹ trong phần pitch):** SAST vs DAST, OWASP Top-10, SQL Injection, XSS (nhấn DOM-based), false positive (dương tính giả) / triage (phân loại), proof-of-concept (PoC — mã khai thác minh họa), ruleset (bộ luật).
- **Mở rộng (nêu trong báo cáo chi tiết, chỉ nhắc nhanh khi trình bày):** XSS reflected / stored, broken access control (lỗ hổng phân quyền), hardcoded secret (khóa bí mật ghi thẳng trong code), false negative (âm tính giả), custom rule (luật tự viết).

**Chức năng dự kiến demo:**

| Phần | Truyền thống (Semgrep CE / ZAP) | AI (Claude) |
| --- | --- | --- |
| **Record & Playback** (Ghi & chạy lại) | **ZAP:** duyệt EShop qua proxy, ghi thành **Zest script** rồi chạy lại; **Semgrep:** lưu ruleset + cấu hình để quét lại y hệt | Dùng lại một **prompt template cố định** để xử lý kết quả mỗi lần chạy |
| **Data-driven** (Chạy theo bộ dữ liệu) | **ZAP Fuzzer** bơm danh sách payload SQLi/XSS vào ô tìm kiếm; **`semgrep --test`** với ca mẫu gắn `ruleid:` / `ok:` | Đưa JSON/SARIF của Semgrep + ZAP vào Claude để triage hàng loạt, xếp thật/giả |
| **Checkpoints** (Điểm kiểm tra) | **`semgrep --error`** chặn bằng exit code; **ZAP baseline** đặt WARN/FAIL trong `rules.conf` | Claude dựng PoC + bản vá để đối chiếu với fix thực tế; sinh custom Semgrep rule |

**Bước AI tổng quát hóa (tái sử dụng):** Nhóm chuẩn hóa một prompt template nhận JSON/SARIF từ bất kỳ công cụ nào (Semgrep, ZAP) để tự động triage + sinh PoC/fix. Độc lập, tái sử dụng cho mọi tool, và không vướng giới hạn 60 credits như Multimodal.

**Mức độ phần DAST:** ZAP ở mức chạy quét, thu alert counts, đưa vào user guide, cùng một đoạn Zest/Fuzzer ngắn khi demo nếu đủ thời gian.

**Vùng chức năng của EShop (SUT) sẽ nhắm tới:** Xác thực tài khoản (Đăng nhập/Đăng ký/Quên mật khẩu), Tìm kiếm sản phẩm, Hồ sơ cá nhân, Giỏ hàng – Thanh toán, và Phân hệ Admin.

Trong số đó, nhóm sẽ chọn **tối thiểu 2 điểm yếu để tái tạo thành PoC hoàn chỉnh** (dự kiến: SQL Injection ở ô tìm kiếm và XSS khi hiển thị dữ liệu người dùng), kèm so sánh bản vá do Claude đề xuất với bản vá thực tế. Các vị trí lỗ hổng cụ thể sẽ được nhóm **xác minh ở Stage S3**.

## 6. AI Disclosure

- **AI đã dùng:** Claude (Anthropic) hỗ trợ soạn ma trận so sánh, bản nháp tài liệu này, và gợi ý các vùng chức năng/điểm lỗ hổng tiềm năng trong EShop dựa trên việc đọc mã nguồn.
- **Nhóm đã tự kiểm chứng ở bước này:** Trên trang chính thức semgrep.dev — việc đổi tên Assistant → Multimodal (19/03/2026), free tier (60 AI credits/tháng, ≤10 repo, ≤10 contributor), yêu cầu platform + SCM của Multimodal, và cách chạy offline (`--metrics=off` + ruleset local). Đối chiếu mô tả lỗ hổng với mã nguồn EShop thật.
- **Sẽ kiểm chứng ở Stage S3:** Các vị trí lỗ hổng cụ thể và khả năng khai thác (PoC) do AI gợi ý sẽ được nhóm tự xác minh bằng cách đọc lại mã nguồn và chạy thử trên EShop thật; nhóm không coi kết quả AI là kết luận cuối cùng.
- Nhóm chịu trách nhiệm về tính chính xác của toàn bộ nội dung phát sinh từ AI.
