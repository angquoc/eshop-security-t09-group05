# activity/: Hoạt động lớp

Trên lớp (khoảng 5 phút): [Quiz Kahoot](https://create.kahoot.it/share/security/43a08384-61a2-4e6b-b9a7-868b06b177ce), chơi cá nhân, 8 câu, mỗi câu 20 giây. Câu hỏi bám bài thuyết trình, trong đó có 3 câu gắn nhãn REAL, FALSE POSITIVE, NEED MORE INFO cho cảnh báo thật trên EShop. Thứ tự câu, đáp án và lời nói: `slides/Kich_ban_thuyet_trinh.md` mục 5.6. Mã PIN và mã QR do Kahoot tạo khi bắt đầu ván. Link trên để công khai cho GV xem, mở ra là thấy cả đáp án nên **không gửi cho lớp trước buổi trình bày**.

Phiếu False-Positive Triage Sprint vẫn nộp theo đề T09 (Stage S5), dùng để tự luyện ở nhà và làm bản in dự phòng khi Kahoot lỗi hoặc mất mạng.

| File | Dành cho | Ghi chú |
| --- | --- | --- |
| `Activity_Worksheet.md` | Nhóm bạn (khán giả) | 12 thẻ finding Semgrep thật, phiếu trả lời, rubric tự chấm, phiếu 1 phút. **Gửi trước 3 ngày** (Seminar_Guide, Stage S5). |
| `Activity_Answer_Key.md` | Người điều phối (Group05) | Nhãn được chấp nhận, nhãn cuối, lệnh reproducer, kết quả 6 lượt AI, heuristic mẫu. **Không gửi trước**, chỉ mở ở bước 0:13. |
| `web/` | Không dùng trên lớp | Bản web của phiếu, đã thay bằng Kahoot (chốt 24/11/2026): 5 phút, 12 thẻ theo thứ tự P1 đến P12, bảng xếp hạng chung (Google Sheet + Apps Script). Sinh từ 2 file trên bằng `web/build_web.py`; cách dựng ở `web/README.md`. |

Yêu cầu của đề T09: Nhóm bạn tự làm được trong **≤ 25 phút**, không cần nhóm mình trợ giúp. Nhãn dựa trên `scripts/ai_triage/reference_labels.md` (NIST SP 500-297 §2.9).
