# Checklist nộp Seminar Lần 2 (Group05, T09)

Hạn: **00h 24/10/2026** (nửa đêm 23→24/10). Gói nộp: `Group05_7-Zip.zip` (đóng gói 23:42 23/10/2026: 58 file, 2,3 MB, chỉ các file nộp, xếp theo thứ tự 1_Slides … 7_AI_Usage_Declaration) (quy định: `GroupID_ZipTool`, ZipTool = công cụ nén; > 20 MB thì chia file).
Mức yêu cầu: ≥ 90% nội dung seminar chính thức (dưới mức này trừ 3đ/10đ, theo `docs/de-bai/FITHCMUS-SoftwareTesting-SeminarRequirements.md`).
GV đọc **slide trước** → slide phải đầy đủ, tự đứng được, có nhắc rõ link video demo.

> Cập nhật bảng này mỗi khi một hạng mục đổi trạng thái. Trạng thái: ⬜ chưa có | 🟨 khung/đang làm | ✅ xong (đã review) | 📦 đã vào zip.

## 1. Bảy hạng mục bắt buộc

| # | Hạng mục | Text (md) | Binary | Trạng thái | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 1 | **Slide** (≤ 15, nền trắng chữ đen, chữ to) | `slides/Seminar_Slides.md` (EN), `slides/Seminar_Slides_vi.md` (VI) | `slides/Seminar_Slides.pptx` + `.pdf` (+ bản `_vi`) | 📦 | 15 slide, PPTX sửa được (tạo bằng `slides/build_deck.js`), PDF xuất từ PowerPoint; slide 13 có link video bấm được. PR #11 |
| 2 | **Báo cáo** (User_Guide, EN, ≥ 6 mục + Failure Modes) | `report/User_Guide.md` | `report/User_Guide.pdf` | 📦 | 0 TODO, PDF 23 trang; kèm `activity/Activity_Worksheet.md` + `Activity_Answer_Key.md`. PR #11 |
| 3 | **Demo video links** | `demo/Demo_Videos.md` | Không có | 📦 | Merge PR #13 (`1e572de`). Video https://www.youtube.com/watch?v=3zcaJJuI9Fg, 7:23, Unlisted; nguồn dựng ở `demo/video/` (PR #12) |
| 4 | **Scripts / source** | `scripts/` | Không có | 📦 | Semgrep rule + `scripts/tests/` (An), PoC `poc_injection.py` + `poc_fix_comparison.md` (An), ZAP plan + CSV + output (Hương), `ai_prompt_template.md` + `ai_triage/` (Ngọc) |
| 5 | **Seminar contribution** | Không có | `admin/seminar/Lan2/Group05-Project_Contribution.xlsx` | 📦 | Từ template môn: D6 = 3, 31 task (An 9, Hương 9, Ngọc 13) có mã commit, số commit 17/18/73; số task, giờ tự tính từ sheet Tasks. Giờ 72 h/người (nhóm tự khai; log prompt đo được ~36 h chỉ trong phiên AI), J = 1/3, Excel tính lại không lỗi; C2 (Class) còn trống | Từ template môn `Seminars/2022-2023-HK2-GroupXX-Project Contribution.xlsx`. |
| 6 | **Git commit log** | `admin/seminar/Lan2/Git_Commit_Log_Total.md` | Không có | 📦 | `main` tại `1e572de`: 108 commit (An 17, Hương 18, Ngọc 73) + 15 merge; không còn commit nào ngoài `main` | Toàn bộ lịch sử (`git log --all`), sinh sau khi cả 3 đã commit xong W05. |
| 7 | **AI usage declaration** | `admin/seminar/Lan2/AI_Usage_Declaration.md` | `admin/seminar/Lan2/AI_Usage_Declaration.pdf` | 📦 | W03 (proposal) + W04 + W05 của cả 3 người, công cụ, cách kiểm chứng, giới hạn và đính chính; PDF 3 trang | Tổng hợp **W04 + W05** (`admin/weekly/W*/<MSSV>.md`) + giai đoạn proposal Lần 1 (W03). |

## 2. Yêu cầu nội dung phải có trước khi nộp (đề T09 + Seminar_Guide + note thầy 16/10)

- [x] ≥ 2 PoC tái hiện thật trên EShop (SQLi + XSS), có so **fix AI vs fix thật** (`poc_injection.py` 5/5, `poc_fix_comparison.md`, clip n04).
- [x] Demo có **1 tính năng tool truyền thống + 1 tính năng AI** (rule of pairing).
- [x] Đủ 3 phần **Record & Playback / Data-driven / Checkpoints** (User_Guide §4.1, cả Semgrep lẫn ZAP).
- [x] User_Guide có mục **Failure Modes** (9 dòng, có minh chứng EShop).
- [x] Mỗi lỗ hổng đủ khung 7 bước (A09 PoC mới quan sát một phần, SSRF chỉ lý thuyết vì EShop không có; #42–#44 chưa chạy PoC: để bản cuối) (`admin/Phan_cong.md`): là gì, CVE ≤ 5 năm, detect thủ công, detect bằng tool, paper CORE/CCF ≥ B ≤ 5 năm, PoC + fix, failure modes.
- [x] **Activity Worksheet**: 12 finding SAST lẫn lộn (real / false positive / need more info) + answer key có reproducer; nhóm bạn tự làm được ≤ 25'.
- [x] Slide ≤ 15, nền trắng chữ đen; video 7:23, có thuyết minh (lời đọc cảnh t32 nói quá một ý, đính chính trong `demo/Demo_Videos.md`).
- [x] Git log đủ 3 người (An 17, Hương 18, Ngọc 73); AI declaration đủ 3 người.

## 3. Seminar contribution: Cách điền template

- Sheet **Summary**: Điền B1 Course (`Software Testing, CSC13003`), B2 Class, B3 Group (`Group05`); D6 = **3** (template để 5 → xóa dòng 20–21); điền MSSV + họ tên dòng 17–19; cột D (số task), F (giờ), H (số commit lấy từ git log); J = phần trăm đóng góp (tham khảo E/G/I). **Không sửa ô xám**; D11 là điểm ước lượng.
- Sheet **Tasks**: Mỗi task 1–2 người, **mỗi người ≥ 5 task**; cột F = minh chứng (commit hash / ảnh chat).

## 4. Không thuộc Lần 2 (để sau, đừng quên)

- **Weekly W05: Không nộp** (tuần đã nộp seminar thì không nộp weekly). Ghi chú + log trong `admin/weekly/W05/` vẫn dùng để gộp vào gói này.
- **In-class activity deck**: Template môn `Seminars/InClass-Activities(...)/T09_Security_Testing_(DAST_-_SAST)_InClass.pptx` ("Need to be updated by Seminar Group"), cập nhật trước buổi seminar.
- Sau seminar (S8): [AI-02] Audit (≥ 600 từ), [AI-03] Disclosure (ký từng người), [AI-04] / Final_Reflection (300 từ), Peer_Review.md, Audience_Feedback_Aggregated.md.
