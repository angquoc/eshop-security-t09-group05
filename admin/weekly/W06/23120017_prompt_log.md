# Prompt Log — Trần Thanh An (23120017) — Tuần W06

Phiên làm việc với Claude Code ngày 30/10/2026 (giờ VN, xấp xỉ theo tiến trình phiên). Gồm prompt THẬT do SV gõ + phần trả lời dạng text của Claude (rút gọn phần dài, bỏ message hệ thống, ngữ cảnh IDE và nội dung tool).

## Prompt 1 — 20:30 30/10/2026

```text
xem làm các tài liệu plan cho phần mới và giải thích cho tôi trước khi làm, chưa đụng code
```

**Claude:**

Đã đọc plan mới của Ngọc: `admin/Roadmap_W06-W12.md`, `admin/Yeu_cau_mon_hoc.md`, `admin/weekly/W06/README.md`. Chưa tạo/sửa gì, giải thích trước.

Giai đoạn mới: từ bản Lần 2 (90%) → bản cuối 100% hạn 11/12; từ giờ chỉ cải thiện chất lượng + sửa lỗi tồn đọng + nộp weekly mỗi tuần (24h thứ Sáu). Tinh thần quan trọng nhất: seminar để **hướng dẫn người mới làm theo từng bước**, không chỉ khoe kết quả. Mốc cứng: 22/11 chốt nội dung; W10 trình bày thử với GVTH (bỏ = −4/10); 26/11 đẩy Moodle; 2/12 trình bày 15 phút; 9/12 nộp S8; 11/12 bản cuối 100%.

Phần của An (A05 + A10 + Semgrep): tuần W06 làm M0 (3 sửa nhỏ) + nộp weekly; W07–W12 chạy paper (A05 = Graph.js PLDI'24), chọn paper A10 thay thế, viết chương slide Semgrep, quay 6 loại video, live demo, S8. Đề xuất tạo: plan cá nhân (draft), ghi chú W06 + log, danh sách M0 fixes. Chờ SV chốt phạm vi.

## Prompt 2 — 20:40 30/10/2026

```text
phân công của tuần này là gì
```

**Claude:**

Bảng W06 (24/10–30/10, hạn file cá nhân 21h 30/10): **An** sửa DOI [P5], chú thích `// Run:` trong 2 file test, kiểm CWE của CVE-2024-4439 → 1 PR `an/...`. **Hương** duyệt PR `ngoc/pdf` + tick cảnh kịch bản lời đọc. **Ngọc** thêm lệnh quét 13 ruleset vào User_Guide §2.4/§3.3, merge PR `ngoc/pdf`. Cả nhóm nộp weekly W06. Việc paper/slide/video là từ W07 trở đi.

## Prompt 3 — 20:48 30/10/2026

```text
giờ cần chuyển sang nhánh nào
```

**Claude:**

Kiểm tra: `an/demo` đã merge vào `main`, nên cả 3 chỗ sửa M0 đều ở `main`. → Tạo 1 nhánh mới từ `main` mới nhất cho cả 3 fix (đúng tinh thần "1 PR an/..."): `git checkout main && git pull origin main && git checkout -b an/fixes`. Không dùng lại `an/demo` (đã merge) hay nhánh cũ. Phát hiện thêm: §7.2 đã ghi "CWE-80 on NVD" nhưng §4.5.1 vẫn ghi CWE-79 — đây là chỗ lệch cần thống nhất.

## Prompt 4 — 20:52 30/10/2026

```text
đặt tên nhánh là an/fixes thôi được không
```

**Claude:** Được, `an/fixes` đúng dạng `an/<mảng>` của CONTRIBUTING, ngắn gọn. Lệnh: `git checkout main && git pull origin main && git checkout -b an/fixes`.

## Prompt 5 — 20:55 30/10/2026

```text
Tạo Ghi chú tuần + prompt log W06 và bắt đầu cập nhật prompt log từ câu giải thích cho tuần này
```

**Claude:** Tạo `admin/weekly/W06/23120017.md` (3 mục: AI usage / Công việc / Minh chứng) và prompt log này, ghi lại các prompt W06 từ phần giải thích plan trở đi.

## Prompt 6 — 21:05 30/10/2026

```text
Hướng dẫn chi tiết để tôi hoàn thành công việc tuần này
```

**Claude:**

Đọc đúng câu chữ 3 chỗ sửa rồi hướng dẫn chi tiết. Fix 1: `report/User_Guide.md` §7.1 đổi DOI `...00133` → `...00098` (đã web-verify đúng). Fix 2: §4.5.1 đổi "CWE-79" → "CWE-79; NVD: CWE-80" cho khớp §7.2. Fix 3: dòng `// Run:` trong 2 file test đổi sang lệnh `semgrep --test` per-file. Kèm lệnh commit (`[report]` + `[admin]`), push, mở PR `an/fixes → main`. Nhắc chọn paper A10 thay thế cho họp 3/11.

## Prompt 7 — 21:12 30/10/2026

```text
- đổi câu fix 3 thành tiếng anh
- Lỗi gì: [semgrep not found khi chạy trong WSL]
```

**Claude:** Đưa bản tiếng Anh cho chú thích fix 3. Giải thích lỗi `semgrep not found`: không phải lỗi code — đang chạy trong WSL (Ubuntu) còn semgrep cài bằng pip trên Python Windows. Cách xử lý: chạy ở terminal Git Bash (Windows) nơi semgrep có sẵn, hoặc `pip install semgrep` trong WSL. Bước verify này không bắt buộc.

## Prompt 8 — 21:20 30/10/2026

```text
kiểm tra và đánh giá lại bài làm. Tại sao trong User_Guide lại để là doi: 10.1109... mà không phải doc. tìm paper A10 luôn
```

**Claude:**

Kiểm tra: cả 3 fix đã áp dụng đúng, `semgrep --test` vẫn 2/2 + 1/1 PASS. Giải thích `doi` = Digital Object Identifier (mã định danh bài báo, chuẩn IEEE), không phải gõ nhầm `doc`. Tìm paper A10 có code: đề xuất **ESSS** (USENIX Security 2024, `github.com/csl-ugent/ESSS`) — phát hiện missing/incorrect error checks, khớp lỗi #61; dự phòng FuzzERR (AsiaCCS'24). Mang ra chốt họp 3/11; W07–W08 chạy artifact rồi thay [P5].

## Prompt 9 — 21:28 30/10/2026

```text
Cập nhật ghi chú, prompt log và đưa lệnh để tôi commit bài làm
```

**Claude:** Cập nhật `23120017.md` (thêm đề xuất ESSS + verify fixes) và prompt log này (Prompt 6–9); đưa lệnh commit `[report]` (3 fix M0) + `[admin]` (ghi chú + log), push nhánh `an/fixes`, mở PR.
