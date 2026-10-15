# T09 — Security Testing (DAST/SAST) · Group05

Seminar môn **Software Testing (CS423/CSC13003)** — GV: Dr. Lâm Quang Vũ · GVTH: Thầy HTThanh.
SUT: [EShop](https://github.com/ttbhanh/eshop-sut) (Node + Express + SQLite / React + Vite).
Phạm vi nhóm: **Nhóm A — Logic ứng dụng & truy cập dữ liệu** (A01, A05, A06, A10, A09, SSRF).

## Thành viên & git username

| MSSV | Họ tên | Git username | Vai trò |
| --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Gaaus56 | Injection (A05) + SAST / Semgrep |
| 23120046 | Hồ Thùy Hương | thhuon | Access Control (A01) + DAST / ZAP·Burp |
| 23120061 | Nguyễn Thị Ánh Ngọc | angquoc | Insecure Design (A06) + A10/A09/SSRF + AI + Điều phối |

## Cấu trúc thư mục

```
docs/        Tài liệu: Đề bài, proposal, khảo sát & phân tích lỗ hổng
report/      Báo cáo seminar (Markdown + PDF)
slides/      Slide (Markdown + PPTX/PDF)
scripts/     Custom Semgrep rules, PoC, prompt template AI
demo/        Link video demo + tóm tắt
activity/    Activity_Worksheet (False-Positive Triage Sprint)
admin/       AI Usage Declaration, Git Commit Log, Weekly Report, contribution
```

> `eshop-sut/` là mã nguồn SUT do môn cung cấp (clone riêng từ repo gốc), **không commit** vào repo này.

## Tiến độ

- [x] Lần 1 — Tool Survey Proposal (đã nộp W03)
- [ ] Deep study: Chạy Semgrep + ZAP trên EShop
- [ ] PoC: SQLi + XSS (so fix AI vs fix thật)
- [ ] Báo cáo · Slide · Video demo
- [ ] Activity Worksheet
- [ ] Lần 2 — nộp 90% (hạn 23/10)
