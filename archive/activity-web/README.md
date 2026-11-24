# archive/activity-web: Bản web của False-Positive Triage Sprint

Bản web 5 phút, có bảng xếp hạng chung. Từ 24/11/2026 trên lớp dùng quiz Kahoot thay cho bản này (`activity/README.md`). Bản 25 phút để tự luyện là `activity/Activity_Worksheet.md`.

| File | Vai trò |
| --- | --- |
| `build_web.py` | Đọc `Activity_Worksheet.md` + `Activity_Answer_Key.md`, sinh `index.html` và `leaderboard.gs`. |
| `template.html` | Giao diện và logic của trang. |
| `leaderboard_template.gs` | Google Apps Script: Nhận bài, chấm điểm, trả đáp án và bảng xếp hạng. |
| `dev_server.js` | Chạy thử trên máy: Phục vụ `index.html` và chạy `leaderboard.gs` trên Sheet giả trong bộ nhớ. |
| `config.json` | Địa chỉ web app Apps Script (`apiUrl`). |
| `index.html` | Trang công khai (sinh ra, không sửa tay). Chỉ có thẻ, không có đáp án. |
| `leaderboard.gs` | Script để dán vào Apps Script (sinh ra, không sửa tay). Có đáp án, không đưa lên repo công khai. |

## Cách chơi

- Mỗi người hoặc mỗi nhóm mở trang trên máy mình, nhập tên (tên nhóm hoặc tên cá nhân, tùy người chơi), bấm "Bắt đầu". Mỗi tên chỉ nộp được một lần, nên các bạn cùng nhóm mà nộp chung một tên thì chỉ bài đầu tiên được ghi.
- 5 phút gắn nhãn theo thứ tự P1 đến P12, mỗi lần một thẻ. Bước cuối "Tìm lỗi trùng": Tích các thẻ do cùng một chỗ sai trong code gây ra (ở EShop, 6 thẻ cùng báo một khóa JWT ghi cứng). Hết giờ trang tự nộp.
- Điểm: 1 điểm mỗi thẻ có nhãn trong tập được chấp nhận, +1 nếu các thẻ đã tích gồm C11 và ít nhất 3 thẻ khác trong nhóm lỗi gốc của đáp án. Riêng bản web: Tích thừa thẻ ngoài nhóm thì không được thưởng (để không ai tích hết 12 thẻ cho chắc). Bằng điểm thì nhóm làm nhanh hơn xếp trên. Lý do không tính vào điểm xếp hạng.
- Nộp xong, trang hiện điểm, hạng lúc nộp và đáp án từng thẻ.
- Bảng xếp hạng để chiếu: Thêm `?board` vào cuối địa chỉ trang. Tự cập nhật mỗi 5 giây.

## Chạy thử trên máy

Cần Node.js. Chạy từ thư mục gốc repo:

```bash
python archive/activity-web/build_web.py
node archive/activity-web/dev_server.js
```

Rồi mở <http://localhost:8765/> (làm bài) và <http://localhost:8765/?board> (bảng xếp hạng). Muốn thử nhiều nhóm trên một máy: Mở thêm một cửa sổ ẩn danh hoặc một trình duyệt khác (cửa sổ thường và cửa sổ ẩn danh không dùng chung bài làm). <http://localhost:8765/clear> xóa bảng. Dữ liệu mất khi tắt server (Ctrl+C).

## Sửa nội dung

Sửa `Activity_Worksheet.md` hoặc `Activity_Answer_Key.md`, rồi chạy từ thư mục gốc repo:

```bash
python archive/activity-web/build_web.py
```

Nếu đáp án đổi: Dán lại `leaderboard.gs` vào Apps Script và deploy bản mới (bước 6 bên dưới). Nếu chỉ đổi thẻ: Chép lại `index.html` sang repo trang công khai.

## Dựng bảng xếp hạng (làm một lần)

Dùng tài khoản Gmail cá nhân. Tài khoản của trường có thể bị chặn quyền chia sẻ "Anyone".

1. Mở <https://sheets.new> để tạo Google Sheet mới, đặt tên, ví dụ `Group05 Triage Sprint`.
2. Trong Sheet: **Extensions > Apps Script**. Xóa code mẫu, dán toàn bộ nội dung `leaderboard.gs`, bấm Save.
3. **Deploy > New deployment**, chọn loại **Web app**:
   - Execute as: **Me**.
   - Who has access: **Anyone**.
   Bấm Deploy, rồi **Authorize access**. Google báo "Google hasn't verified this app" vì script do mình viết: Bấm **Advanced**, rồi **Go to ... (unsafe)**, rồi **Allow**.
4. Chép **Web app URL** (dạng `https://script.google.com/macros/s/.../exec`) vào `config.json`, chạy lại `build_web.py`.
5. Kiểm tra: Mở `<Web app URL>?action=board` trên trình duyệt, phải thấy `{"ok":true,"rows":[]}`.
6. Khi đổi script về sau: **Deploy > Manage deployments**, bấm sửa (biểu tượng bút), Version: **New version**, Deploy. Cách này giữ nguyên địa chỉ web app.

## Trước mỗi buổi (tập dượt, trình bày thật)

Xóa kết quả cũ: Trong Apps Script, chọn hàm `clearSubmissions` ở thanh trên, bấm **Run**. Kết quả từng nhóm (nhãn, lý do, thời gian) xem ở tab `Submissions` của Sheet.

## Dự phòng

Mất mạng hoặc Apps Script lỗi thì trang không nộp được bài (câu trả lời vẫn giữ trên máy, có nút "Thử nộp lại"). Khi đó dùng bản in `Activity_Worksheet.md`, mục 0.
