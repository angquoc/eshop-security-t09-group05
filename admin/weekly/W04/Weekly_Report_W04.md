# Weekly Report — Group05 — Tuần thực hành 04

Môn học: Testing — CQ2023/3 — GVTH Hồ Tuấn Thanh.
Chủ đề: T09 Security Testing (DAST/SAST). SUT: EShop.
Tuần báo cáo: Thứ Hai 12/10 → Thứ Sáu 16/10/2026.
Giai đoạn: Khảo sát & lập kế hoạch (chưa chạy công cụ, chưa quay demo).

## 1. Thành viên & phân công

| MSSV | Họ tên | Git username | Mảng phụ trách |
| --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Gaaus56 | Injection (A05) + A10 + SAST / Semgrep |
| 23120046 | Hồ Thùy Hương | thhuon | Access Control (A01) + DAST / ZAP·Burp |
| 23120061 | Nguyễn Thị Ánh Ngọc | angquoc | Insecure Design (A06) + A09 + SSRF + AI + điều phối |

## 2. Công việc đã làm trong tuần

1. **Lập repo chung** `eshop-security-t09-group05`: cấu trúc thư mục, quy tắc commit/branch (CONTRIBUTING), phân công 3 người.
2. **Khảo sát lỗ hổng:** gộp OWASP Top 10 (2021 + 2025) với OWASP API Security Top 10 (2023) → 16 loại; đối chiếu từng loại với mã nguồn EShop và `npm audit`.
3. **Gộp danh sách lỗi** của các thành viên thành một bảng chung (Markdown + Excel), đánh dấu mức độ demo được trên EShop (🟢/🟡/🔴).
4. **Phối hợp nhóm cùng chủ đề T09:** đối chiếu cách chia lỗ hổng, **chốt nhận Nhóm A** (A01, A05, A06, A10, A09, SSRF).
5. (Mốc) **Proposal Lần 1** (Tool Survey) đã nộp ở W03.
6. **Bắt đầu dựng môi trường & cài công cụ** (Semgrep, ZAP) trên máy từ 15/10 — khởi động phần deep study.

## 3. Sản phẩm (trong repo)

- `docs/Group05_Tool_Survey_Proposal.md` / `.pdf` — proposal Lần 1.
- `docs/khao-sat/Tong_hop_lo_hong_OWASP_EShop.md` — khảo sát & tổng hợp lỗ hổng.
- `docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md` / `.xlsx` — bảng gộp danh sách lỗi + feasibility.
- `docs/khao-sat/Ke_hoach_chia_viec_T09.md`, `admin/Phan_cong.md` — kế hoạch & phân công.
- `README.md`, `CONTRIBUTING.md` — tổ chức repo.

## 4. Minh chứng

- Repo: https://github.com/angquoc/eshop-security-t09-group05
- Git commit log: xem `Git_Commit_Log_Total.md` (kèm trong file nộp).
- *Tuần này chưa chạy ứng dụng nên chưa có screenshot app / video demo — sẽ có từ tuần sau khi bắt đầu chạy Semgrep và ZAP trên EShop.*

## 5. Kế hoạch tuần tới (tuần thực hành 05)

| Người | Việc |
| --- | --- |
| An | Cài Semgrep, chạy `p/owasp-top-ten` trên EShop, thu output cho mảng Injection (A05) |
| Hương | Cài ZAP, chạy baseline scan trên EShop đang chạy, bắt đầu mảng Access Control (A01) |
| Ánh Ngọc | Dựng prompt template AI chung; khung báo cáo + slide; mảng A06/A09/SSRF |

## 6. Khó khăn & lưu ý

- Phạm vi Nhóm A khá rộng (6 nhóm OWASP) nên cần chia nhỏ và bắt đầu chạy công cụ sớm.
- Thời gian tới mốc nộp 90% (23/10) gấp; nhóm bám theo lộ trình chi tiết `admin/Roadmap_15-23.md`.
