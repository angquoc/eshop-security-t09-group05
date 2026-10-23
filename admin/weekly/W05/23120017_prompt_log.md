# Prompt Log — Trần Thanh An (23120017) — Tuần W05

Phiên làm việc với Claude Code ngày 23/10/2026 (giờ VN, xấp xỉ theo tiến trình phiên). Gồm prompt THẬT do SV gõ + phần trả lời dạng text của Claude (rút gọn phần dài, bỏ message hệ thống, ngữ cảnh IDE và nội dung tool). Mọi kết quả nêu dưới đây đều chạy thật trên máy và lưu trong `admin/weekly/W05/23120017/`.

## Prompt 1 — 13:35 23/10/2026

```text
giờ tới giai đoạn tiếp theo của đồ án, chưa đụng code, đầu tiên đọc tài liệu và cho biết tôi phải làm gì
```

**Claude:**

Đã đọc `admin/seminar/Lan2/Checklist.md`, `admin/Roadmap_15-23.md`, `admin/Phan_cong.md` và các file W05 mới.

Giai đoạn này là **Seminar Lần 2 — nộp ≥ 90% nội dung**, hạn gói là 00h 24/10; phần cá nhân bỏ vào `admin/weekly/W05/` trước 22h 23/10. Tuần này **không nộp weekly riêng**, ghi chú + log vẫn dùng để gộp vào gói seminar.

Việc của An (mảng A05 Injection + A10 + Semgrep): (1) PoC SQLi + XSS có so fix AI vs fix thật; (2) custom Semgrep rule; (3) viết mục A05/A10 trong `report/User_Guide.md` theo khung 7 bước + slide 6/9/11; (4) ghi chú W05 + prompt log.

Một mâu thuẫn cần lưu ý khi viết báo cáo: kết luận "Semgrep bắt 0/7" ở W04 chỉ đúng với ruleset `p/owasp-top-ten`; Ngọc đã quét 13 ruleset và thấy `p/expressjs` bắt được SQLi — nên trong báo cáo phải nói rõ phạm vi.

## Prompt 2 — 13:50 23/10/2026

```text
Hoàn thành mục 1 và giải thích chi tiết. Cho các subagent đánh giá lại sau khi đã hoàn thành mục 1. Không quay video
```

**Claude:**

Để có bằng chứng thật (không mô phỏng), đã dựng SUT chạy thật: `npm install` backend, seed DB, `node server.js` → `http://localhost:3000`. Xác minh từng payload bằng curl trước khi viết script.

Đã viết `scripts/poc_injection.py` — PoC **data-driven** (mọi ca trong danh sách `CASES`) + **checkpoint** (mỗi ca có hàm `check`, exit code ≠ 0 nếu có ca hỏng), và `scripts/poc_fix_comparison.md` — so fix AI vs fix thật. Chạy thật: **5/5 checkpoint PASS**:
- SQLi boolean `' OR '1'='1'` → trả cả bảng sản phẩm.
- SQLi `'` → lộ `SQLITE_ERROR` (lỗi #59).
- SQLi UNION → lấy được **mật khẩu admin dạng rõ** `Admin123!`.
- Stored XSS: đăng ký tên = `<img onerror>` → server lưu và trả về không escape.

Fix thật (tham số hóa `LIKE '%' || ? || '%'`) đã kiểm chứng: trả 0 dòng cho payload, 1 dòng cho từ khóa thường.

Sau đó spawn 2 subagent phản biện. Subagent "yêu cầu môn": PoC đạt, nhắc còn thiếu W05 note/log, custom rule, §4.5.1, slide. Subagent "bảo mật": đúng file:dòng và fix đúng, nhưng chỉ ra **lỗi thật**: #25 là stored *self*-XSS (nổ trong phiên của chính mình), không phải chéo tài khoản — lỗi chéo thật sự là #26 (địa chỉ giao hàng → trang admin). Đã sửa lại doc + script và thêm bằng chứng before/after cho fix.

## Prompt 3 — 14:10 23/10/2026

```text
- Thư mục eshop-sut ở trong gitinore
- Nếu Phần mục 1 của tôi thì tiếp tục hoàn thành toàn bộ nhiệm vụ còn lại của tôi.
- Xuất prompt log trong ngày hôm nay (phần prompt để thực hiện nhiệm vụ này)
- Làm việc, tạo file, thư mục theo quy định trong tài liệu.
- chưa tạo commit. Nếu cần tạo thêm nhánh cho các phần việc hãy thông báo
- Dùng vài subagent để đánh giá, phản biện lại phần công việc đã làm
```

**Claude:**

**Custom Semgrep rule** `scripts/semgrep_eshop_rules.yaml` (3 rule: SQLi template string CWE-89, `dangerouslySetInnerHTML` CWE-79, lộ `err.message` CWE-209). Khi viết gặp 2 lỗi phải sửa: dấu `:` trong pattern YAML phải để trong ngoặc kép; pattern JSX phải bọc trong element `<$EL ... />` chứ không để trần. Chạy thật lần đầu ra 6 finding; sau review (subagent chỉ ra rule lộ lỗi chỉ bắt dạng `.send`, bỏ sót 14 chỗ `res.json({ error: err.message })`), đã mở rộng rule → **20 finding** (1 SQLi + 4 sink XSS + 15 chỗ lộ `err.message`), 0 lỗi parse. So với `p/owasp-top-ten` bắt 0 trong phạm vi.

**Báo cáo** `report/User_Guide.md`: viết §2.2 (cài Semgrep), §3.1 (lần quét đầu), §4.2 (custom rule), §4.5.1 (A05 đủ 7 bước), §4.5.3 (A10), §4.1, §5 (Failure Modes row 1–2), §7.1/§7.2.

**Slide** EN + VI: slide 6 (A05), slide 9 (A10), slide 11 (ma trận kết quả).

**CVE/paper — kiểm chứng trước khi trích:** CVE-2023-34362 (MOVEit SQLi), CVE-2024-4439 (WordPress stored XSS); paper Splendor (ISSTA 2023, CORE A) và Detecting Exception Handling Bugs (ICSE 2023, CORE A*) — đã tra venue và tác giả qua tìm kiếm.

**W05 note** `23120017.md` (3 mục) + prompt log này. Chưa commit để SV tự commit; đề xuất kế hoạch nhánh/commit. Spawn 3 subagent phản biện lại toàn bộ.

## Prompt 4 — 14:50 23/10/2026

```text
đầu tiền commit phần hiện tại trước, tôi chọn cách B, chia nhỏ commit chi tiết
```

**Claude:**

Trước khi commit, tổng hợp 3 subagent review và sửa các lỗi thật: 2 danh sách tác giả paper bị cắt/sai thứ tự → đổi về "et al."; rule lộ lỗi quá hẹp → mở rộng (6 → **20 finding**, bắt đủ 15 chỗ `err.message`); thêm footnote làm rõ "0 trong phạm vi" (`p/owasp-top-ten` vẫn báo 3 finding `hardcoded-jwt-secret` ngoài phạm vi); `server.js:390`→`:391`. Chạy lại xác nhận PoC 5/5 và rule 20 finding.

Commit theo cách B (nhiều commit nhỏ) trên `an/poc`: `[semgrep]` rule, `[semgrep]` output+triage, `[report]`, `[slides]`, `[admin]` note+log. Tất cả tác giả Tran Thanh An.

## Prompt 5 — 15:15 23/10/2026

```text
tại sao các commit của tôi lại dính claude vào, giờ có thể xóa được không
(chọn: dựng branch sạch chỉ việc của An)
tự chạy chụp XSS cho tôi; file package-lock.json ở đâu ra
```

**Claude:**

Badge "claude" đến từ dòng `Co-Authored-By: Claude` mình thêm vào mỗi commit; SV vẫn là tác giả duy nhất. Theo lựa chọn "branch sạch": dựng lại `an/poc` thành 8 commit của An trên nền `main`, bỏ dòng co-author và bỏ luôn merge nhầm `huong/zap`, rồi force-push (giữ backup local `backup/an-poc-claude-20261023`). Từ nay không thêm co-author nữa (đã lưu vào memory dự án). Khi dựng lại có xung đột ở `User_Guide.md` (§4.1, §7) do trước đó lẫn nội dung của Hương — đã resolve theo hướng chỉ giữ phần của An, để TODO cho Hương/Ngọc.

`package-lock.json` ở thư mục gốc là **stub rỗng** (`"packages": {}`), sinh ra do có lúc chạy nhầm `npm` ở gốc repo → đã xóa; cũng đã dọn trạng thái cherry-pick thừa.

**Chụp ảnh XSS tự động**: lái Chrome bằng Puppeteer trên app thật (`localhost:5173`) — đăng ký tài khoản tên = payload `<img src=x onerror=...>`, đăng nhập qua UI thật → payload chạy trong header (`App.jsx:27`): `alert()` nổ (bắt được text) và một banner đỏ hiện **JWT phiên bị đánh cắp** từ `localStorage`. Lưu `23120017/03_xss_stored_alert.png` + `03_xss_evidence.txt`. Kiểm lại git: working tree clean, PR `an/poc → main` fast-forward không xung đột.

## Prompt 6 — 15:40 23/10/2026

```text
- bạn có đảm bảo git đã clean, không gây lỗi, conflic khi PR không
- cập nhật và commit chi tiết push prompt log, toàn bộ bài làm. Xuất prompt cho đúng format giống w04
- gọi vài subagent đánh giá lại bài làm một lần nữa: mức độ hoàn thành, format
- Giải thích cho tôi chi tiết toàn bộ bài làm
```

**Claude:**

Kiểm git: working tree clean; `origin/main` chưa có commit mới kể từ lúc dựng nhánh, nên `an/poc` là chuỗi thẳng trên `main` → PR **fast-forward, không xung đột** (đã chạy `git merge-tree` dry-run, không có dấu conflict).

Đổi prompt log sang đúng format W04: heading `## Prompt N — HH:MM 23/10/2026`, `**Claude:**` xuống dòng, nội dung viết đầy đủ hơn (không chỉ tóm tắt một dòng).

Spawn 2 subagent đánh giá cuối: (1) hoàn thành + format → ~95% phần việc của An, PASS mọi mục cốt lõi, flag prompt log nên đầy đủ hơn; (2) độ chính xác kỹ thuật → PoC 5/5, rule 20 finding, số "20" nhất quán, CVE/paper/file:dòng đúng, chỉ 1 lỗi nhỏ `App.jsx:793`→`795`. Đã sửa typo và commit; giải thích chi tiết toàn bộ bài làm cho SV.

## Prompt 7 — 15:55 23/10/2026

```text
cập nhật prompt log
```

**Claude:** Thêm Prompt 6 và Prompt 7 vào log cho khớp tiến trình; commit + push (không gắn co-author theo quy ước đã lưu).
