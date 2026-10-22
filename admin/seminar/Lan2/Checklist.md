# Checklist nộp Seminar Lần 2 (Group05, T09)

Hạn: **00h 24/10/2026** (nửa đêm 23→24/10). Gói nộp: `Group05_<ZipTool>.zip`.
Mức yêu cầu: ≥ 90% nội dung seminar chính thức (dưới mức này trừ 3đ/10đ, theo `docs/de-bai/FITHCMUS-SoftwareTesting-SeminarRequirements.md`).
GV đọc **slide trước** → slide phải đầy đủ, tự đứng được, có nhắc rõ link video demo.

> Cập nhật bảng này mỗi khi một hạng mục đổi trạng thái. Trạng thái: ⬜ chưa có | 🟨 khung/đang làm | ✅ xong (đã review) | 📦 đã vào zip.

## 1. Bảy hạng mục bắt buộc

| # | Hạng mục | Text (md) | Binary | Trạng thái | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 1 | **Slide** (≤ 15, nền trắng chữ đen, chữ to) | `slides/Seminar_Slides.md` (EN), `slides/Seminar_Slides_vi.md` (VI) | `slides/Seminar_Slides.pptx` + `.pdf` | 🟨 khung | Xuất bằng Marp (`npx @marp-team/marp-cli`). Phải nhắc link video. |
| 2 | **Báo cáo** (User_Guide, EN, ≥ 6 mục + Failure Modes) | `report/User_Guide.md` | `report/User_Guide.pdf` | 🟨 khung | Kèm `activity/Activity_Worksheet.md` (+ answer key), là deliverable riêng của T09. |
| 3 | **Demo video links** | `demo/Demo_Videos.md` | Không có | ⬜ | Mẫu: Tên, Link YouTube, Thời lượng, Tóm tắt. Video 5–8', thuyết minh EN, nền trắng. |
| 4 | **Scripts / source** | `scripts/` | Không có | 🟨 | Có: `ai_prompt_template.md` (khung). Cần: custom Semgrep rule, PoC SQLi/XSS, output triage AI. |
| 5 | **Seminar contribution** | Không có | `admin/seminar/Lan2/Group05-Project_Contribution.xlsx` | ⬜ | Từ template môn `Seminars/2022-2023-HK2-GroupXX-Project Contribution.xlsx`. |
| 6 | **Git commit log** | `admin/seminar/Lan2/Git_Commit_Log_Total.md` | Không có | ⬜ | Toàn bộ lịch sử (`git log --all`), sinh sau khi cả 3 đã commit xong W05. |
| 7 | **AI usage declaration** | `admin/seminar/Lan2/AI_Usage_Declaration.md` | `admin/seminar/Lan2/AI_Usage_Declaration.pdf` | ⬜ | Tổng hợp **W04 + W05** (`admin/weekly/W*/<MSSV>.md`) + giai đoạn proposal Lần 1 (W03). |

## 2. Yêu cầu nội dung phải có trước khi nộp (đề T09 + Seminar_Guide + note thầy 16/10)

- [ ] ≥ 2 PoC tái hiện thật trên EShop (SQLi + XSS), có so **fix AI vs fix thật**.
- [ ] Demo có **1 tính năng tool truyền thống + 1 tính năng AI** (rule of pairing).
- [ ] Đủ 3 phần **Record & Playback / Data-driven / Checkpoints**.
- [ ] User_Guide có mục **Failure Modes** (≥ 3 cách tool đánh lừa người dùng, có minh chứng EShop).
- [ ] Mỗi lỗ hổng đủ khung 7 bước (`admin/Phan_cong.md`): là gì, CVE ≤ 5 năm, detect thủ công, detect bằng tool, paper CORE/CCF ≥ B ≤ 5 năm, PoC + fix, failure modes.
- [ ] **Activity Worksheet**: 12 finding SAST lẫn lộn (real / false positive / need more info) + answer key có reproducer; nhóm bạn tự làm được ≤ 25'.
- [ ] Slide ≤ 15, nền trắng chữ đen; video 5–8', có thuyết minh.
- [ ] Git log đủ 3 người; AI declaration đủ 3 người.

## 3. Seminar contribution: Cách điền template

- Sheet **Summary**: Điền B1 Course (`Software Testing, CSC13003`), B2 Class, B3 Group (`Group05`); D6 = **3** (template để 5 → xóa dòng 20–21); điền MSSV + họ tên dòng 17–19; cột D (số task), F (giờ), H (số commit lấy từ git log); J = phần trăm đóng góp (tham khảo E/G/I). **Không sửa ô xám**; D11 là điểm ước lượng.
- Sheet **Tasks**: Mỗi task 1–2 người, **mỗi người ≥ 5 task**; cột F = minh chứng (commit hash / ảnh chat).

## 4. Không thuộc Lần 2 (để sau, đừng quên)

- **Weekly W05: Không nộp** (tuần đã nộp seminar thì không nộp weekly). Ghi chú + log trong `admin/weekly/W05/` vẫn dùng để gộp vào gói này.
- **In-class activity deck**: Template môn `Seminars/InClass-Activities(...)/T09_Security_Testing_(DAST_-_SAST)_InClass.pptx` ("Need to be updated by Seminar Group"), cập nhật trước buổi seminar.
- Sau seminar (S8): [AI-02] Audit (≥ 600 từ), [AI-03] Disclosure (ký từng người), [AI-04] / Final_Reflection (300 từ), Peer_Review.md, Audience_Feedback_Aggregated.md.
