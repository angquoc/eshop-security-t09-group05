# Video phần AI: Timeline và phụ đề (W10)

Người làm: Nguyễn Thị Ánh Ngọc (23120061). Hai video không có thuyết minh, chỉ có phụ đề tiếng Việt chèn cứng (theo yêu cầu dựng video của Hương), 1920x1080. File video gửi Hương qua Drive để đưa vào playlist của nhóm, không commit vì dung lượng lớn. Phụ đề gốc nằm trong `srt/`.

| Video | Độ dài | Nội dung | Phụ đề |
| --- | --- | --- | --- |
| `ai_full_sub.mp4` | 7:57 | Ghép 5 phần: Setup, demo đơn giản, demo phức tạp, data-driven, trường hợp AI không xử lý được | `srt/ai_full_sub.vi.srt` (từng phần: `srt/ai_02` đến `srt/ai_06`) |
| `ai_07_skills_sub.mp4` | 5:47 | Dùng 4 skill AI của nhóm (`scripts/skills/`) trên EShop | `srt/ai_07_skills.vi.srt` (64 câu) |

## 1. Nguồn clip

- Quay mới ngày 23/11: `ai_02_setup` (chuẩn bị input), `ai_04_complex_demo` (Prompt D, kiểm bằng request thật), `ai_06_failure_modes` (các trường hợp AI sai).
- Dùng lại 3 clip quay cho Lần 2 (n02, n03, n05) cho phần demo đơn giản và data-driven, vì xem lại vẫn đúng kịch bản.
- Ngày 24/11 rà lại theo yêu cầu dựng video của Hương: Dùng được cả 15 cảnh, không quay lại. Chỉ cắt và che: Chữ "Pause recording", đoạn chờ AI chạy, đường dẫn có MSSV, bookmark, avatar, cửa sổ chat.
- Video skill quay ngày 25/11 (bản gốc 7:16). Bản dựng đầu có nhiều đoạn dừng hình, đo lại chỉ 12% là quay thật; dựng lại còn 70% quay thật. Cắt các đoạn mở README có tài khoản thử, cửa sổ khác lọt vào hình, các lần gõ nhầm lệnh.
- Phụ đề chỉ giải thích cái đang có trên màn hình. Mỗi con số trong phụ đề đọc từ màn hình của clip, không lấy từ tài liệu khác. Đoạn tua nhanh ghi (×2), (×6) ở cuối câu.

## 2. `ai_full_sub.mp4` (7:57)

| Mốc | Phần | Nội dung |
| --- | --- | --- |
| 0:00 | Setup (`ai_02`) | Prompt template: Prompt A, B, C, D dùng để làm gì |
| 0:41 | | Quét EShop bằng 13 ruleset của Semgrep, ra 13 file JSON |
| 1:09 | | Gộp thành một input: 13 finding từ 13 file |
| 1:38 | Demo đơn giản (`ai_03`) | Mở phiên Claude Code mới |
| 1:44 | | Mở Prompt A, đọc luật của prompt |
| 2:01 | | Gửi prompt, AI trả lời (khoảng 57 giây) |
| 2:17 | | Đọc kết quả: F3, F8 là FALSE POSITIVE, F10 là REAL |
| 2:51 | Demo phức tạp (`ai_04`) | Prompt D: Yêu cầu FR-09 và code coupon |
| 3:20 | | Gửi prompt, AI trả lời (khoảng 57 giây) |
| 3:38 | | Đọc kết quả: C3, C4, C5 và công thức phần trăm |
| 4:27 | | Kiểm bằng request thật: -4.500.000 / 5.000.000 và HTTP 400 |
| 4:54 | | So bản sửa SQL injection của AI và của nhóm |
| 5:28 | Data-driven (`ai_05`) | Record & Playback: Prompt lưu nguyên văn |
| 5:40 | | Data-driven: Prompt A trên 4 alert của ZAP |
| 6:25 | | Checkpoints: 6 cách chạy, 11/11 và 10/11 |
| 6:50 | AI không xử lý được (`ai_06`) | Mã sai: A02 / CWE-497, tra OWASP thì nằm ở A01 |
| 7:21 | | Nói quá chắc: F13, 4/6 cách chạy |
| 7:36 | | Bỏ sót: Race ở bộ đếm `login_attempts` |
| 7:44 | | Không kết luận được: Code checkout không có trong input |
| 7:51 | | Cách phòng |

## 3. `ai_07_skills_sub.mp4` (5:47)

| Mốc | Phần | Nội dung |
| --- | --- | --- |
| 0:00 | Cài skill | Chép folder skills vào `.claude/skills`, kiểm đủ 4 skill |
| 0:11 | | Gõ `/` trong Claude Code là thấy skill |
| 0:17 | Trong file skill có gì | Mở `SKILL.md` của `doi-chieu-yeu-cau` |
| 0:23 | | Quyền chỉ đọc: Read, Grep, Glob |
| 0:28 | | Các bước và 4 kết luận: Sai, Một phần, Đúng, Chưa đủ thông tin |
| 0:37 | | Luật: Mỗi kết luận phải trích dòng code; kết luận là giả thuyết |
| 0:49 | Skill 1: Phân loại cảnh báo | Đầu vào: 13 cảnh báo Semgrep |
| 1:04 | | Gọi skill, skill tự đọc code |
| 1:18 | | Kết quả: 11 REAL (2 ít đáng kể), 2 FALSE POSITIVE |
| 1:25 | | F3 báo nhầm, F5 ít đáng kể, F10 lỗi thật |
| 1:43 | | 3 gốc lỗi: Khóa JWT, mã đặt lại mật khẩu, ghép chuỗi SQL |
| 1:51 | Skill 2: Đối chiếu yêu cầu | FR-09: 5 điều kiện C1 đến C5 và công thức giảm giá |
| 2:01 | | Gọi skill với FR-09 |
| 2:10 | | Kết quả: C3, C4, phần trăm sai; checkout lưu tiền client gửi; C5 đúng một phần |
| 2:44 | | Mở `server.js` đối chiếu dòng 400 |
| 2:56 | | Phần đã đọc và chưa đọc |
| 3:01 | Skill 3: Viết ca kiểm | Gọi skill trong cùng phiên |
| 3:14 | | 6 ca kiểm, có ca đối chứng; mong đợi tính từ yêu cầu |
| 3:26 | | Data-driven: Các ca nằm trong file JSON; Checkpoint: `mong_doi` |
| 3:43 | | Người tự chạy ca kiểm |
| 3:47 | | Từng ca: Đối chứng đạt; C3, C4, phần trăm, C5, checkout không đạt |
| 4:18 | | 1 đạt, 5 không đạt |
| 4:24 | Skill 4: Đề xuất bản sửa | Gọi skill với file ca kiểm |
| 4:33 | | Gốc lỗi và cách sửa từng lỗi |
| 4:46 | | Chỗ có thể hỏng: App mobile sẽ nhận 401 |
| 4:53 | | File diff: Dòng 39 dùng `>=`, dòng 54 chia 100 |
| 5:06 | Áp bản sửa, chạy lại | Chép bản sao, áp diff bằng `git apply` |
| 5:17 | | Bật bản sao ở cổng 3000 |
| 5:27 | | Record & Playback: Chạy lại đúng ca kiểm cũ |
| 5:35 | | 6 đạt, 0 không đạt |
| 5:41 | | AI đọc và viết; người chạy, áp sửa, kết luận |

File ca kiểm và bản sửa dùng trong video: `skill_test/3_ca_kiem_FR-09.json`, `skill_test/4_ban_sua_FR-09.diff`.
