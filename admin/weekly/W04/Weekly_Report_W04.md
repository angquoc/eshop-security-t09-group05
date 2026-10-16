# Weekly Report — Group05 — Tuần thực hành 04

- **Môn học:** Testing — CQ2023/3 — GVTH Hồ Tuấn Thanh.
- **Chủ đề:** T09 Security Testing (DAST/SAST). SUT: EShop.
- **Tuần báo cáo:** Thứ Hai 12/10 → Thứ Sáu 16/10/2026.
- **Giai đoạn:** Khảo sát, lập kế hoạch, và bắt đầu deep study — đã chạy Semgrep (SAST) + ZAP baseline (DAST) trên EShop.

## 1. Thành viên & phân công

| MSSV | Họ tên | Git username | Mảng phụ trách |
| --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Gaaus56 | Injection (A05) + A10 + SAST / Semgrep |
| 23120046 | Hồ Thùy Hương | thhuon | Access Control (A01) + DAST / ZAP·Burp |
| 23120061 | Nguyễn Thị Ánh Ngọc | angquoc | Insecure Design (A06) + A09 + SSRF + AI + điều phối |

## 2. Công việc đã làm trong tuần

### An (23120017) — A05 Injection + A10 (SAST / Semgrep)

- Cài **Semgrep bằng Docker** (1.180.0); chạy `p/owasp-top-ten` trên `backend` + `frontend-web` + `frontend-admin` (**75 rule / 50 file**).
- Kết quả: **3 finding** (cùng rule `hardcoded-jwt-secret`, đều đúng nhưng **ngoài phạm vi** A05/A10).
- **Triage:** Semgrep bắt **0/7** lỗ hổng trong phạm vi → cả 7 là **false negative**; không có false positive. **grep SAST thủ công** bắt **6/7** chỗ Semgrep bỏ sót (Semgrep chỉ hơn ở `test_profile.js:4`).

### Hương (23120046) — A01 Broken Access Control (DAST / ZAP)

- Dựng EShop chạy local (backend `:3000`, web `:5173`, admin `:5174`); cài **ZAP bằng Docker** (2.17.0).
- Chạy **ZAP baseline**: Web (AJAX spider) **45 URL / 9 WARN / 0 FAIL**; API **6 URL / 6 WARN / 0 FAIL**.
- **Triage:** ZAP baseline bắt **0/5** lỗ hổng A01 → cả 5 **false negative** (spider không đăng nhập, không chạm `/api/admin/*`, `/api/orders/:id`, `/api/users/me`). Ngoài phạm vi: CORS `*` + thiếu security header là **true positive**; 3 cảnh báo là false positive (dev server / `node_modules`).

### Ngọc (23120061) — Dựng repo + khảo sát OWASP + điều phối

- Dựng **khung repo** `eshop-security-t09-group05`: Cấu trúc thư mục, quy ước commit/branch (CONTRIBUTING), bảng phân công, roadmap.
- Khảo sát & gộp **OWASP Top 10 (2021 + 2025)** với **API Security Top 10 (2023)** → **16 loại**; đối chiếu từng loại với mã nguồn EShop + `npm audit`.
- Gộp danh sách lỗi của nhóm thành **bảng chung** (Markdown + Excel) + đánh giá feasibility.
- Dựng **khung AI prompt template** (triage finding), **khung slide seminar 15 trang** (EN + VI) và **khung User_Guide** (theo khung 7 bước) để tuần sau hoàn thiện.
- Phối hợp nhóm cùng chủ đề T09, **chốt nhận Nhóm A** (A01, A05, A06, A10, A09, SSRF).
- Gộp **weekly report + AI declaration**; (mốc) **Proposal Lần 1** đã nộp W03.

> **Phát hiện chính trong tuần:** Với **cấu hình mặc định** (Semgrep `p/owasp-top-ten`, ZAP baseline không đăng nhập), cả hai công cụ **bỏ sót toàn bộ lỗ hổng trong phạm vi** (Semgrep **0/7**, ZAP **0/5**). Nguyên nhân cụ thể còn là **giả thuyết**, sẽ kiểm chứng tuần sau bằng **custom rule** (SAST) + **quét có đăng nhập / request thủ công** (DAST) + **AI triage**. Đây sẽ là tư liệu cho mục *Failure Modes*.

## 3. Sản phẩm (trong repo)

- Proposal & khảo sát: `docs/Group05_Tool_Survey_Proposal.md/.pdf`, `docs/khao-sat/Tong_hop_lo_hong_OWASP_EShop.md`, `docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md/.xlsx`, `docs/khao-sat/Ke_hoach_chia_viec_T09.md`.
- Danh sách lỗi cá nhân (tuần 3): `docs/khao-sat/23120017_EShop_Vulnerability_List.md` (An), `docs/khao-sat/EShop_Vulnerability_List.md` (Hương).
- Output Semgrep (An): `admin/weekly/W04/23120017/semgrep_owasp.{txt,json}`, `semgrep_triage.md`.
- Output ZAP (Hương): `admin/weekly/W04/23120046/zap_baseline_{web,api}.{html,json,md,txt}`, `zap_triage.md`.
- Tổ chức repo + kế hoạch: `README.md`, `CONTRIBUTING.md`, `admin/Phan_cong.md`, `admin/Roadmap_15-23.md`.
- Khung tài liệu seminar (Ngọc): `scripts/ai_prompt_template.md`, `slides/Seminar_Slides.md` + `slides/Seminar_Slides_vi.md`, `report/User_Guide.md`.

## 4. Minh chứng

- Repo: https://github.com/angquoc/eshop-security-t09-group05
- Git commit log: `Git_Commit_Log_Total.md` (kèm trong file nộp).
- Ảnh quá trình chạy công cụ: An — `23120017/01_semgrep_version.png`, `02_semgrep_scan_summary.png`; Hương — `23120046/01_eshop_web_running.png` … `04_zap_report_api.png`.
- Minh chứng phần Ngọc: Các tài liệu khảo sát/proposal/bảng lỗi trong repo + lịch sử commit (`Git_Commit_Log_Total.md`).
- *Chưa tái hiện từng lỗ hổng bằng PoC thủ công (để tuần 05); video demo sẽ có ở giai đoạn seminar.*

## 5. Kế hoạch tuần tới (tuần thực hành 05)

| Người | Việc |
| --- | --- |
| An | Viết **custom Semgrep rule** bắt các lỗi bị bỏ sót; bắt đầu **PoC SQLi + XSS** |
| Hương | ZAP **quét có đăng nhập** / gửi request thủ công tái hiện A01 (BFLA/BOLA/BOPLA); PoC |
| Ngọc | Hoàn thiện **prompt template AI** + so sánh agent; khung **User_Guide**/slide; mảng A06/A09/SSRF; tìm **research paper** (≥B, ≤5 năm) |

## 6. Khó khăn & lưu ý

- Phạm vi Nhóm A rộng (6 nhóm OWASP) → chia nhỏ, chạy công cụ sớm (đã bắt đầu tuần này).
- Tool mặc định (Semgrep rule có sẵn + ZAP baseline) bỏ sót lỗ hổng trọng tâm → cần custom rule + quét có đăng nhập ở tuần sau.
- Mốc nộp 90% (23/10) gấp; bám lộ trình `admin/Roadmap_15-23.md`.
