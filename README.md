# T09: Security Testing (DAST/SAST), Group05

Seminar môn **Software Testing (CS423/CSC13003)**. GV: Dr. Lâm Quang Vũ | GVTH: Thầy HTThanh.
SUT: [EShop](https://github.com/ttbhanh/eshop-sut) (Node + Express + SQLite / React + Vite).
Phạm vi nhóm: **Nhóm A: Logic ứng dụng và truy cập dữ liệu** (A01, A05, A06, A10, A09, SSRF).

## Thành viên và git username

| MSSV | Họ tên | Git username | Vai trò |
| --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Gaaus56 | Injection (A05) + A10 + SAST / Semgrep |
| 23120046 | Hồ Thùy Hương | thhuon | Access Control (A01) + DAST / ZAP |
| 23120061 | Nguyễn Thị Ánh Ngọc | angquoc | Insecure Design (A06) + A09 + SSRF + AI + Điều phối |

## Cấu trúc thư mục

```
docs/
  de-bai/     Tài liệu môn (đề bài, briefing, spec T09)
  khao-sat/   Khảo sát và phân tích lỗ hổng của nhóm
  audit/      Bài audit A06, A09, SSRF (EN + VI)
  Group05_Tool_Survey_Proposal.*   Proposal Lần 1 (đã nộp)
report/       User_Guide.md (báo cáo chính) + PDF
slides/       Deck HTML bản chính + bản xuất PDF, PPTX, kịch bản thuyết trình
scripts/      Custom Semgrep rules, PoC, ZAP plan, prompt template AI, output AI triage
demo/         Link video demo + tóm tắt
activity/     Activity_Worksheet + Answer_Key (False-Positive Triage Sprint); trên lớp chơi quiz Kahoot
admin/        Phân công, yêu cầu môn, kế hoạch, quy ước
  weekly/W<ID>/   Ghi chú + AI log từng người theo tuần; gói nộp weekly
  seminar/<đợt>/  Gói nộp seminar tổng hợp (Lan2/, Final/): checklist, git log, AI declaration, contribution
archive/      Bản cũ không còn dùng (slide cũ, activity bản web); xem archive/README.md
```

> Không nằm trong repo (gitignore, chỉ có ở máy local): `eshop-sut/` (mã nguồn SUT, clone riêng từ repo gốc) và `draft/` (file cũ, nháp cá nhân).

## Tiến độ

Yêu cầu của môn: `admin/Yeu_cau_mon_hoc.md`. Kế hoạch chi tiết từng tuần: `admin/Roadmap_W06-W12.md`.

**Đã nộp**
- [x] Lần 1: Tool Survey Proposal (W03)
- [x] Lần 2: Nộp 90% (00h 24/10): Semgrep + ZAP trên EShop, PoC SQLi + XSS + A01 + A06 (fix AI vs fix thật), User_Guide, slide, video demo, Activity Worksheet + đáp án

**Bản cuối 100% (W06 đến W12)**
- [x] Tổng hợp yêu cầu môn và lập kế hoạch W06 đến W12 (W06)
- [x] Họp 3/11: Làm lại toàn bộ video và slide cho người mới, thêm kịch bản thuyết trình, activity web hoặc quiz
- [x] Khung deck, khuôn chương cho từng tool, dàn ý kịch bản thuyết trình (W07)
- [ ] Slide bản đủ theo khuôn chương (W08)
- [ ] Quay lại video: Setup, khái niệm, demo đơn giản, phức tạp, không xử lý được, data-driven (W08 đến T4 25/11)
- [ ] Activity: Quiz Kahoot (chốt T3 24/11, chạy thử T4 25/11)
- [ ] Demo nội bộ (tập dượt lần 1) (CN 22/11)
- [ ] Trình bày thử với GVTH (book lịch 23–24/11 sau buổi demo nội bộ; ngày thử do GVTH xếp)
- [ ] Đẩy tài liệu lên Moodle + gửi slide cho GV (T5 26/11)
- [ ] Trình bày (T4 2/12; lùi từ 25/11 vì lớp nghỉ tuần 14–20/11)
- [ ] S8: AI Audit, AI Disclosure, Reflection (T4 9/12)
- [ ] Chạy lại paper từ source code công bố (sau buổi trình bày, W11 đến W12)
- [ ] Nộp bản hiệu chỉnh cuối 100% (T6 11/12)
