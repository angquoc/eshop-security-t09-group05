# T09 — Security Testing (DAST/SAST) · Group05

Seminar môn **Software Testing (CS423/CSC13003)** — GV: Dr. Lâm Quang Vũ · GVTH: Thầy HTThanh.
SUT: [EShop](https://github.com/ttbhanh/eshop-sut) (Node + Express + SQLite / React + Vite).
Phạm vi nhóm: **Nhóm A — Logic ứng dụng & truy cập dữ liệu** (A01, A05, A06, A10, A09, SSRF).

## Thành viên & git username

| MSSV | Họ tên | Git username | Vai trò |
| --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Gaaus56 | Injection (A05) + A10 + SAST / Semgrep |
| 23120046 | Hồ Thùy Hương | thhuon | Access Control (A01) + DAST / ZAP·Burp |
| 23120061 | Nguyễn Thị Ánh Ngọc | angquoc | Insecure Design (A06) + A09 + SSRF + AI + Điều phối |

## Cấu trúc thư mục

```
docs/
  de-bai/     Tài liệu môn (đề bài, briefing, spec T09)
  khao-sat/   Khảo sát & phân tích lỗ hổng của nhóm
  Group05_Tool_Survey_Proposal.*   Proposal Lần 1 (đã nộp)
report/       User_Guide.md (báo cáo chính) + PDF
slides/       Seminar_Slides (≤15, nền trắng chữ đen)
scripts/      Custom Semgrep rules, PoC, prompt template AI
demo/         Link video demo + tóm tắt
activity/     Activity_Worksheet (False-Positive Triage Sprint)
admin/        Phan_cong, Roadmap, quy ước
  weekly/W<ID>/   Ghi chú + AI log từng người theo tuần; gói nộp weekly
  seminar/<đợt>/  Gói nộp seminar tổng hợp (Lan2/, Final/): checklist, git log, AI declaration, contribution
```

> Không nằm trong repo (gitignore, chỉ có ở máy local): `eshop-sut/` (mã nguồn SUT, clone riêng từ repo gốc) và `draft/` (file cũ/nháp cá nhân).

## Tiến độ

- [x] Lần 1 — Tool Survey Proposal (đã nộp W03)
- [ ] Deep study: Chạy Semgrep + ZAP trên EShop
- [ ] PoC: SQLi + XSS (so fix AI vs fix thật)
- [ ] Báo cáo · Slide · Video demo
- [ ] Activity Worksheet
- [ ] Lần 2 — nộp 90% (hạn 23/10)
