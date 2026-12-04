# Đăng tài liệu trước buổi seminar (1/12/2026)

Mình đăng tài liệu của nhóm lên Drive, rồi đăng bài kèm link trên Moodle và Facebook lớp, chiều 1/12, trước buổi trình bày T4 2/12.

## 1. Xem cách các nhóm khác đăng

Mình gom bài đăng của 9 nhóm khác (8, 9, 3, 4, 12, 7, 6, 11, 10 và 13) đưa AI so sánh. AI mở folder Drive công khai của từng nhóm để xem bên trong có gì.

| Nhóm | Trong Drive có |
| --- | --- |
| 08 | Báo cáo PDF, slide PDF (link activity web để ngay trong bài đăng) |
| 09 | Slide, báo cáo, file link video, source zip, git log, AI declaration, contribution |
| 03 | Video mp4, báo cáo, slide, nguyên source EShop |
| 04 | File link video, file link web luyện tập, báo cáo, slide, source zip |
| 12 | Báo cáo, slide, file link video, skills.zip, source zip |
| 07 | Báo cáo docx, slide |
| 06 | Giống nhóm 09 (gần như cả gói nộp bài) |
| 11 | Video mp4, báo cáo, slide |
| 10 và 13 | Slide, hai báo cáo, file link repo, file link video |

Không nhóm nào để file activity hay README trong Drive. Nhóm 08 và 04 có activity nhưng để dạng link web.

## 2. Folder Drive

Bản đầu AI dựng có 6 folder con và một README.txt (slide, báo cáo, video, activity, skill, script). Mình rút gọn theo 3 ý:
- Cái gì đã có link thì chỉ ghi link, không rải nhiều folder.
- Bỏ phiếu activity, vì trên lớp đã đổi sang quiz Kahoot và không nhóm nào up file activity.
- Bỏ README.txt, vì link video đã có trong slide và trong bài đăng. Đánh số từng file để người xem biết nên xem cái nào trước.

Bản đã up (folder trên máy `D:\Dang\Test\Group05_T09_Seminar_Drive`, 5 file):

| File | Nội dung | Dung lượng |
| --- | --- | --- |
| `1_Seminar_Slides.pdf` | Deck 98 slide | 9,1 MB |
| `1_Seminar_Slides.pptx` | Deck 98 slide | 10,2 MB |
| `2_User_Guide.pdf` | Hướng dẫn cài và dùng từng công cụ | 1,2 MB |
| `3_Skill.zip` | 4 skill Claude Code của nhóm, cách cài trong README.md | 12 KB |
| `4_Script.zip` | Rule Semgrep, PoC injection, plan ZAP, bộ prompt AI | 20 KB |

Repo nhóm để private, nên script phải nén vào Drive chứ không thay bằng link repo được. AI đã quét các file, không có mật khẩu, token hay đường dẫn máy.

## 3. Bài đăng

AI soạn nhiều lượt, mình sửa ở các lượt sau:
- Tiêu đề và nội dung phải theo mẫu của các nhóm đã đăng ("Nhóm X - Tài liệu cho Seminar ...", câu nhờ xem trước để chuẩn bị câu hỏi).
- Bản AI ghi mục tiêu là "tìm lỗ hổng trên EShop". Mình sửa: Seminar đi từ lý thuyết rồi mới cụ thể hóa trên EShop, để người mới hiểu và tự làm được; EShop chỉ là ví dụ minh họa.
- Bản có đoạn mô tả từng phần thì quá dài; mình yêu cầu bám sát độ dài các bài mẫu.

Bản cuối AI soạn theo các ý trên (log prompt 4.8). Mình dán link Drive vào rồi đăng; bản trên Moodle, Facebook mới là bản chính thức:

```text
Nhóm 05 - Tài liệu cho Seminar T09: Security Testing (SAST/DAST)

Chào thầy và các bạn,

Nhóm 05 xin gửi link tài liệu cho buổi Seminar T09 Security Testing (SAST/DAST) vào Thứ Tư 2/12. Nội dung đi từ lý thuyết kiểm thử bảo mật (OWASP Top 10, SAST, DAST, AI) đến cách tìm từng loại lỗ hổng bằng Semgrep, OWASP ZAP và Claude, có demo minh họa trên EShop.

Link drive: <link Drive của nhóm>
Playlist video demo: https://www.youtube.com/playlist?list=PLHFjf_dr87Y0

Mọi người xem trước tài liệu để nắm tổng quan nội dung và chuẩn bị câu hỏi trao đổi trong buổi seminar nhé.

Cảm ơn thầy và các bạn.
```
