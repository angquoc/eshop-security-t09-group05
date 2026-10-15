# Lộ trình 15/10 → 23/10 — Group05 (tới mốc nộp 90%)

Mốc cuối: **Seminar Lần 2 — nộp 90%, hạn 23/10 (nửa đêm)**. Phạm vi Nhóm A: A01, A05, A06, A10, A09, SSRF.
Người: **An** (Injection/A05 + A10 + Semgrep) · **Hương** (Access Control/A01 + ZAP·Burp) · **Ngọc** (A06 + A09 + SSRF + AI + điều phối).

> Nguyên tắc: làm tới đâu commit tới đó; cuối tuần này vẫn nộp weekly dù chưa xong hết.

## Bảng tổng (deliverable cần cho Lần 2)
**User_Guide.md** (báo cáo chính — ≥6 mục: Introduction · Install · First Test · Advanced Usage · Troubleshooting · References, + **Failure Modes**) + PDF · Slide (md+pptx/pdf, ≤15) · Video demo (5–8') · Scripts/source (rule Semgrep, PoC, prompt AI) · Activity Worksheet (+answer key) · Seminar contribution (Google Sheet) · Git log (md) · AI Usage Declaration (md+pdf).

> **Thuật ngữ theo bài giảng thầy (S11.1):** Gọi đúng **SAST** (Semgrep) · **DAST** (ZAP) · **SCA** (npm audit/Snyk) · nhắc **IAST**; mở đầu nêu 6 nguyên lý (Confidentiality, Integrity, Authentication, Authorization, Availability, Non-repudiation). Lỗ hổng Nhóm A trình bày theo các nhóm test-case thầy nêu: Authentication / Input Validation / App & Business Logic / Other.
> **Sau seminar (S8, không thuộc 90%):** [AI-02] Audit (≥600 từ) · [AI-03] Disclosure (ký per member) · [AI-04]/Final_Reflection (300 từ) · Peer_Review.md (2 nhóm bạn) · Audience_Feedback.

## Lịch theo ngày

| Ngày | An (A05/A10 · Semgrep) | Hương (A01 · ZAP/Burp) | Ngọc (A06/A09/SSRF · AI · điều phối) |
| --- | --- | --- | --- |
| **T4 15/10** | Cài Semgrep (local hoặc Docker/WSL); chạy `semgrep --config p/owasp-top-ten eshop-sut/`, lưu output + screenshot | Dựng EShop chạy (backend+frontend); cài ZAP; chạy baseline scan, lưu alert + screenshot | Hoàn tất repo/weekly; dựng khung báo cáo + khung slide; tạo file prompt template AI |
| **T5 16/10** | Hoàn tất scan; commit output + điền AI section; viết nháp lý thuyết A05 | Hoàn tất baseline; commit output + điền AI section | Gom **Group05-04.zip** + **nộp weekly** (trước khi thầy check T7) |
| **T6 17/10** | PoC **SQLi** (ô tìm kiếm) + 1 **XSS**; viết mục A05 theo khung 6 bước | ZAP/Burp thể hiện **BFLA** (gọi API admin bằng token user) + **BOLA** (đổi id đơn); viết mục A01 | Dựng **prompt template** hoàn chỉnh; đưa output Semgrep/ZAP vào Claude để triage; viết mục A06 |
| **T7 18/10** | Hoàn tất A05 + A10 (lộ lỗi SQL, CSV rollback…); viết custom rule Semgrep | Hoàn tất A01 (BFLA/BOLA/BOPLA); chụp PoC | **So sánh agent** (cùng prompt: Claude vs ChatGPT/Gemini); viết A09 + SSRF (lý thuyết) |
| **CN 19/10** | Rà lại mục của mình + nộp phần vào báo cáo chung | Rà lại + nộp phần vào báo cáo chung | Ghép **báo cáo** (tất cả mục) + dựng **slide** (≤15) |
| **T2 20/10** | Chuẩn bị đoạn demo SAST (Semgrep + AI triage) | Chuẩn bị đoạn demo DAST (ZAP Zest/Fuzzer) | Soạn **Activity Worksheet** (False-Positive Triage Sprint); mục **Failure Modes** |
| **T3 21/10** | Quay đoạn video mảng mình | Quay + **ghép video** 5–8' | Hoàn thiện báo cáo + slide; điền **Seminar contribution** |
| **T4 22/10** | Review chéo | Review chéo | Sinh **git log**, **AI Usage Declaration** (bản seminar), xuất PDF tất cả |
| **T5 23/10** | — Cả nhóm: ghép **Group05_<ZipTool>.zip**, đối chiếu rubric, **nộp trước nửa đêm** — | | |

## Tự kiểm trước khi nộp (theo rubric T09)
- [ ] Demo có **1 feature truyền thống + 1 feature AI** (rule pairing).
- [ ] Có đủ **3 phần**: Record & Playback / Data-driven / Checkpoints.
- [ ] Tái hiện **≥ 2 PoC** thật (SQLi + XSS), có so **fix AI vs fix thật**.
- [ ] User guide/báo cáo có mục **Failure Modes** (≥ 3 cách tool đánh lừa).
- [ ] **Activity Worksheet** làm được trong ≤ 25 phút.
- [ ] Slide ≤ 15, **nền trắng chữ đen**; video 5–8', có thuyết minh.
- [ ] Git log đủ **3 người**; AI Usage Declaration đầy đủ.

## Ghi chú
- Nếu Semgrep khó chạy trên Windows → dùng **Docker/WSL**; tạm thời có thể dùng SAST thủ công (grep theo mẫu) để có minh chứng trước.
- "90%" nghĩa là gần đủ, không cần hoàn hảo; phần còn 10% chỉnh ở bản cuối (Tuần 12).
