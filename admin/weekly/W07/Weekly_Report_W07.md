# Weekly Report: Group05, tuần thực hành 07

- **Môn học:** Testing, CQ2023/3.
- **Chủ đề:** T09 Security Testing (DAST/SAST). SUT: EShop.
- **Tuần báo cáo:** Thứ Bảy 31/10 đến thứ Sáu 06/11/2026.
- **Giai đoạn:** Hoàn thiện bản cuối 100% (W06 đến W12): Chốt hướng làm lại slide, video, activity; sửa ngày trình bày thành T4 25/11 và lập lại lịch; bắt đầu slide bản cuối.

## 1. Thành viên và phân công

| MSSV | Họ tên | Git username | Mảng phụ trách |
| --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Gaaus56 | Injection (A05) + A10 + SAST / Semgrep |
| 23120046 | Hồ Thùy Hương | thhuon | Access Control (A01) + DAST / ZAP + dựng video |
| 23120061 | Nguyễn Thị Ánh Ngọc | angquoc | Insecure Design (A06) + A09 + SSRF + AI + điều phối |

## 2. Công việc đã làm trong tuần

### Cả nhóm: Họp 3/11
- Chốt làm lại toàn bộ video (có cài đặt, từng demo riêng, làm bản dự phòng) và slide (đủ mọi phần, người mới tự làm theo được); thêm kịch bản thuyết trình; activity làm web nếu được, không thì quiz.

### An (23120017): Chủ trì họp, duyệt PR, rà tài liệu

> Ngọc ghi theo thông tin của nhóm, vì An bận nên chưa có ghi chú tuần lúc gộp. An không dùng AI trong tuần (`AI_Usage_Declaration.md` mục 2.1). An sẽ bổ sung ghi chú tuần; phần nào chưa kịp chuyển sang W08.

- Chủ trì buổi họp nhóm T3 3/11 (các quyết định ở mục "Cả nhóm" trên).
- Duyệt (approve) các PR của nhóm trong tuần; việc bấm merge do Hương và Ngọc làm.
- Đọc lại toàn bộ tài liệu md của nhóm.
- Tuần này An không có commit: Các việc trên không cần sửa file trong repo.

### Hương (23120046): Rà yêu cầu paper, bổ sung việc dở, duyệt PR
- Rà yêu cầu chạy lại paper: GV chỉ yêu cầu dùng code tác giả công bố, chạy lại kết quả đã công bố rồi thử trên trường hợp thực tế; không quy định tool hay số paper.
- Bổ sung việc dở vào kế hoạch: Phần DAST chỉ dùng ZAP, không làm Burp (đề T09 cho chọn một tool chính, đề xuất S1 đã duyệt); paper A01 chưa chọn; bỏ timestamp cho video cũ vì video làm lại toàn bộ; lời đọc video Lần 2 đã được An, Ngọc duyệt.
- `demo/video/README.md`: Ghi rõ An và Ngọc đã duyệt lời đọc (`c2915e9`).
- Duyệt và merge PR #20 (`ngoc/slides`, `3918e17`) và PR #23 (`ngoc/chapter-ai`, `a083fe0`).

### Ngọc (23120061): Điều phối, lập lại lịch, slide bản cuối, 4 lượt AI
- Dựng tuần W07 (`356170b`); ghi quyết định họp 3/11 vào file yêu cầu và kế hoạch (`afc904b`).
- **Sửa ngày trình bày:** Theo bảng đăng ký chủ đề của lớp, T9 trình bày tuần lý thuyết 11, tức **T4 25/11** (kế hoạch cũ ghi 2/12 là sai). Lập lại lịch W08–W12 (`6453f73`, `b000fcf`, `a06fd10`): Xong mọi thứ CN 15/11, trình bày thử với GVTH dự kiến 16–17/11, Moodle T5 19/11, S8 T4 2/12; chạy lại paper dời sau buổi trình bày.
- **Khung deck bản cuối** (PR #20): Cấu trúc deck tập trung vào 3 chương tool + audit, khuôn 7 mục cho mỗi chương tool, dàn ý kịch bản thuyết trình 15 phút (`5997138`, `64df88e`, `9c3fcb8`, `edf1d28`, `d2769d7`).
- **Làm trước phần slide W08 của mình** (EN + VI, 30 slide, nhánh `ngoc/chapter-ai`): Chương AI 14 slide (`cf47813`, `7b0397a`, `77fca64`), audit A06/A09/SSRF 8 slide (`d5b080f`), mở đầu + kiến thức chung 8 slide (`877a5fd`).
- **4 lượt AI cô lập** để lấp các ô "chưa chạy" của bảng "Ai tìm ra lỗi nào": Prompt D với FR-08 (#38 tìm ra), FR-10 (#44 tìm ra nhưng có comment gợi ý trong code), FR-19 (#43 tìm ra) (`0d18210`); prompt mới review log cho A09 (#58 tìm ra) (`635db7b`). Không có nhận định sai.
- **Đồng bộ tài liệu** theo kết quả trên: Bài audit EN + VI (`7f4f81d`), User_Guide + PDF (`8fdecc3`), prompt template thêm Prompt E (`8491d6a`).
- Cập nhật README nhóm (`63a1281`); merge PR #22 (ghi chú W07 của Hương, `ca09069`); gộp weekly W07.

## 3. Sản phẩm (trong repo)

- Kế hoạch và yêu cầu: `admin/Roadmap_W06-W12.md`, `admin/Yeu_cau_mon_hoc.md`, `README.md`.
- Slide: `slides/Khung_deck.md`, `slides/Kich_ban_thuyet_trinh.md`, `slides/chapters/` (chương AI, audit A06/A09/SSRF, mở đầu; EN + VI).
- AI triage: `scripts/ai_triage/promptD_fr08_*`, `promptD_fr10_*`, `promptD_fr19_*`, `promptE_a09_*` (prompt nguyên văn + câu trả lời + đối chiếu), `scripts/ai_prompt_template.md`.
- Báo cáo: `report/User_Guide.md` + `.pdf`, `docs/audit/A06_A09_SSRF.md` + `_vi.md`.
- Ghi chú tuần + log AI: `23120046.md`, `23120061.md` và các file `_prompt_log.md` đi kèm.

## 4. Minh chứng

- Repo: https://github.com/angquoc/eshop-security-t09-group05
- Git commit log: `Git_Commit_Log_Total.md` (mục 2 là commit của tuần này).
- PR trong tuần: #20 (`ngoc/slides`), #22 (`huong/w07`), #23 (`ngoc/chapter-ai`, 10 commit slide, AI, tài liệu của Ngọc) đã merge. PR #21 mở nhầm chiều (từ `main` vào `ngoc/chapter-ai`): Chỉ cập nhật nhánh `ngoc/chapter-ai` theo `main`, không đổi `main`; sau đó mở lại đúng chiều thành PR #23.

## 5. Kế hoạch tuần tới (W08: thứ Bảy 7/11 đến thứ Sáu 13/11)

| Người | Việc |
| --- | --- |
| An | Bổ sung ghi chú tuần W07; chương slide Semgrep theo khuôn 7 mục + slide audit A05, A10 (đề xuất T3 10/11); quay clip Semgrep, gửi Hương trễ nhất T6 13/11 |
| Hương | Chương slide ZAP + slide audit A01 (đề xuất T3 10/11); kịch bản clip cho cả nhóm theo 6 loại; quay clip ZAP |
| Ngọc | Tự cài và chạy Semgrep, ZAP theo chương của An, Hương (T3 10 – T4 11/11); quay clip AI; ghép deck EN; thiết kế activity, chốt web hay quiz (T5 12 – T6 13/11) |

## 6. Khó khăn và lưu ý

- Ngày trình bày sớm hơn kế hoạch cũ 1 tuần (25/11 thay vì 2/12): Từ nay tới Moodle 19/11 còn khoảng 2 tuần, nên chạy lại paper dời sau buổi trình bày để tập trung vào các yêu cầu chính.
- Lượt AI trên FR-10 không chứng minh được AI tự tìm ra #44: Code có comment nói sẵn quy tắc đúng. Ghi lại thành một rủi ro mới khi dùng AI ("comment trong code có thể lộ đáp án").
