# Prompt Log — Trần Thanh An (23120017) — Tuần W05

Nguyên văn phiên làm việc với Claude Code ngày 23/10/2026 (giờ VN). Chỉ gồm prompt THẬT do SV gõ + phần trả lời dạng text của Claude; đã bỏ message hệ thống, ngữ cảnh IDE và nội dung tool. Một số prompt phụ (hỏi thao tác, xác nhận) được rút gọn.

## Prompt 1 — giai đoạn tiếp theo

```text
giờ tới giai đoạn tiếp theo của đồ án, chưa đụng code, đầu tiên đọc tài liệu và cho biết tôi phải làm gì
```

**Claude:** Đọc checklist Seminar Lần 2, roadmap, phân công. Tóm tắt: giai đoạn này nộp ≥90% nội dung seminar, hạn 22h 23/10 cho phần cá nhân. Việc của An: PoC SQLi+XSS, custom Semgrep rule, mục A05/A10 trong báo cáo + slide, ghi chú W05 + prompt log. Nêu các mâu thuẫn cần báo Ngọc (kết luận "0/7" chỉ đúng với `p/owasp-top-ten`).

## Prompt 2 — hoàn thành mục 1 (PoC)

```text
Hoàn thành mục 1 và giải thích chi tiết. Cho các subagent đánh giá lại sau khi đã hoàn thành mục 1. Không quay video
```

**Claude:** Dựng EShop thật (`npm install`, seed, `node server.js`), xác minh từng payload bằng curl, rồi viết `scripts/poc_injection.py` (data-driven + checkpoint) và `scripts/poc_fix_comparison.md` (so fix AI vs fix thật, đã kiểm chứng parameterized query trả 0 dòng). Chạy thật: 5/5 checkpoint PASS. Lấy được mật khẩu admin rõ qua UNION. Spawn 2 subagent review.

- **Subagent 1 (yêu cầu môn):** PoC PASS; nhắc còn thiếu W05 note/log, custom rule, §4.5.1, slide.
- **Subagent 2 (bảo mật):** đúng file:dòng, fix đúng; **lỗi thật:** #25 là self-XSS chứ không phải chéo tài khoản (lỗi chéo là #26). Đã sửa doc + script; thêm bằng chứng before/after cho fix.

## Prompt 3 — hoàn thành toàn bộ phần còn lại

```text
- Thư mục eshop-sut ở trong gitinore
- Nếu Phần mục 1 của tôi thì tiếp tục hoàn thành toàn bộ nhiệm vụ còn lại của tôi.
- Xuất prompt log trong ngày hôm nay (phần prompt để thực hiện nhiệm vụ này)
- Làm việc, tạo file, thư mục theo quy định trong tài liệu.
- chưa tạo commit. Nếu cần tạo thêm nhánh cho các phần việc hãy thông báo
- Dùng vài subagent để đánh giá, phản biện lại phần công việc đã làm
```

**Claude:**
- **Custom Semgrep rule** `scripts/semgrep_eshop_rules.yaml` (3 rule). Sửa 2 lỗi khi viết: colon trong pattern YAML phải quote; pattern JSX phải bọc trong element `<$EL ... />`. Chạy thật lần đầu: 6 finding. Sau review (subagent chỉ ra rule lộ lỗi quá hẹp), mở rộng dạng `res.json({ error: err.message })` → **20 finding** (1 SQLi + 4 sink XSS + 15 chỗ lộ `err.message`), 0 parse error. Triage: `admin/weekly/W05/23120017/semgrep_custom_rules_triage.md`.
- **Báo cáo** `report/User_Guide.md`: §2.2, §3.1, §4.2, §4.5.1 (A05, 7 bước), §4.5.3 (A10), §4.1, §5 (row 1–2), §7.1/§7.2.
- **Slide** EN+VI: slide 6, 9, 11.
- **CVE/paper có kiểm chứng:** CVE-2023-34362 (MOVEit SQLi), CVE-2024-4439 (WordPress stored XSS); Splendor (ISSTA 2023, CORE A), Detecting Exception Handling Bugs (ICSE 2023, CORE A*). Xác minh venue + tác giả qua tìm kiếm trước khi trích.
- **W05 note** `23120017.md` + prompt log này.
- Chưa tạo commit (để SV tự commit); đề xuất kế hoạch nhánh/commit. Spawn 3 subagent phản biện lại toàn bộ.

## Prompt 4 — review, sửa, commit

```text
đầu tiền commit phần hiện tại trước, tôi chọn cách B, chia nhỏ commit chi tiết
```

**Claude:** Tổng hợp 3 subagent review. Sửa lỗi thật: 2 danh sách tác giả paper bị cắt → "et al."; mở rộng rule lộ lỗi (6 → **20 finding**, bắt đủ 15 chỗ `err.message`); footnote "0 trong phạm vi" (p/owasp vẫn báo 3 finding ngoài phạm vi); `server.js:390`→`:391`. Chạy lại: PoC 5/5, rule 20 finding. Commit 5 commit nhỏ trên `an/poc` (`[semgrep]×2`, `[report]`, `[slides]`, `[admin]`).

## Prompt 5 — gỡ co-author claude + chụp ảnh XSS

```text
tại sao các commit của tôi lại dính claude vào, giờ có thể xóa được không
(chọn: dựng branch sạch chỉ việc của An)
tự chạy chụp XSS cho tôi; file package-lock.json ở đâu ra
```

**Claude:** Giải thích badge "claude" đến từ dòng `Co-Authored-By` mình thêm; SV vẫn là tác giả duy nhất. Dựng lại `an/poc` sạch: 8 commit của An trên `main`, bỏ co-author + bỏ merge nhầm `huong/zap`, force-push (có backup local). Từ nay không thêm co-author (đã lưu memory). `package-lock.json` là stub rỗng do chạy nhầm `npm` ở thư mục gốc → đã xóa. **Chụp ảnh XSS tự động** bằng Puppeteer + Chrome: đăng ký tên = payload `<img onerror>`, đăng nhập qua UI thật, payload chạy trong header → `alert()` nổ (bắt được text) + banner đỏ hiện **JWT phiên bị đánh cắp** từ `localStorage`. Ảnh: `23120017/03_xss_stored_alert.png`, log: `03_xss_evidence.txt`.
