---
marp: true
theme: default
paginate: true
backgroundColor: "#ffffff"
color: "#000000"
style: |
  section { font-size: 28px; }
  h1, h2 { color: #000000; }
  table { font-size: 22px; }
  pre { font-size: 18px; }
---

<!--
Bản tiếng Việt của slides/chapters/closing.md (phần 6–8: Tổng hợp, Activity, Kết thúc). Khớp từng slide; sửa bản nào thì sửa luôn bản kia.
Giữ nguyên tiếng Anh: Tên tool, nhãn REAL / FALSE POSITIVE / NEED MORE INFO, tên mục OWASP.
-->

## ★ Ba tool, Nhóm A: Ai tìm ra lỗi nào?

| Lỗi | Thủ công | Semgrep (ruleset → custom) | ZAP (baseline → checkpoint) | AI |
| --- | --- | --- | --- | --- |
| A05 SQLi, 4 sink XSS | ✓ | ✗ → ✓ | ✗ (passive, không gửi tấn công) | ✓ |
| A10 Lộ thông báo lỗi SQL | ✓ | ✗ → ✓ | ✗ | ✓ |
| A01 #1–#5 | ✓ | ✗ | ✗ → ✓ 5/5 | ✓ |
| A06 #38–#44 | ✓ | ✗ | ✗ | ✓ khi có yêu cầu + handler |
| A09 Không log sự kiện bảo mật | ✓ grep | ✗ | ✗ | ✓ review log |

<!-- Nguồn: User_Guide §4.5, §5; slide audit của từng mảng; dòng AI của A01 lấy từ §4.5.2 bước 4 (Claude giải thích lỗ hổng của baseline và soạn plan; đã kiểm bằng cách chạy ZAP) -->

---

## Mỗi tool đánh lừa ra sao, và cách phòng

| Tool | Đánh lừa ra sao trên EShop | Cách phòng |
| --- | --- | --- |
| Semgrep | Tên ruleset không phải độ phủ; 13 finding chỉ có 3 gốc lỗi | Nhiều ruleset + custom rule; gộp theo gốc lỗi |
| ZAP | Baseline sạch trong khi 5 lỗi phân quyền khai thác được | Checkpoint với danh tính thứ hai và đối chứng dương |
| AI | Nhãn nghe rất chắc, ghi sai mã OWASP/CWE, không thấy code không được đưa | Nhãn tham chiếu đã duyệt; đưa nguyên handler; gửi lại request của AI |

<!-- Nguồn: User_Guide §5 -->

---

## ★ Activity: False-Positive Triage Sprint

<!-- TODO activity: link + QR sau khi làm xong activity (M5, quyết định 6/11: web hoặc quiz) -->

Quét mã QR hoặc mở link. Gán nhãn REAL, FALSE POSITIVE hoặc NEED MORE INFO cho từng thẻ, kèm lý do một dòng; làm theo thứ tự ưu tiên. Luật chơi và đáp án có sẵn trên trang.

Bản in dự phòng: `activity/Activity_Worksheet.md`.

---

## ★ Tổng kết

1. **Mỗi tool chỉ thấy một phần lỗi.** SAST đọc code, DAST gọi app đang chạy, không cái nào biết quy tắc nghiệp vụ: Hãy đặt yêu cầu cạnh code mà đọc.
2. **Triage, không phải quét, mới là phần tốn công.** 13 finding chỉ có 3 gốc lỗi; một report sạch có thể giấu 5 lỗi khai thác được.
3. **AI nhanh, nhưng mọi kết luận đều phải kiểm thật.** Đưa cho AI yêu cầu và nguyên handler, rồi gửi lại request của nó trên app đang chạy.

**Câu hỏi?**

<!-- Nguồn: User_Guide §1.1, §4.4, §5 -->

---

## Tài liệu tham khảo, video và nhóm

- **Video:** Playlist <!-- TODO video link -->, mỗi tool một video + video tổng quan; danh sách trong `demo/Demo_Videos.md`.
- **Chuẩn và dữ liệu:** OWASP Top 10:2025; NIST SP 500-297; NVD cho mọi CVE; paper trong User_Guide §7.1 (CORE A hoặc A\*).
- **Repo:** <https://github.com/angquoc/eshop-security-t09-group05> (User_Guide, scripts, audit, prompt AI và câu trả lời gốc).
- **Khai báo AI:** Có dùng Claude, ChatGPT và Gemini; mọi output đều được thành viên nhóm kiểm lại (User_Guide Phụ lục A; AI Usage Declaration hằng tuần).
- **Nhóm:** Trần Thanh An (Semgrep, A05, A10), Hồ Thùy Hương (ZAP, A01, video), Nguyễn Thị Ánh Ngọc (AI, A06, A09, SSRF, điều phối). Đóng góp: User_Guide Phụ lục B.

<!-- Nguồn: User_Guide §7, Phụ lục A, B -->
