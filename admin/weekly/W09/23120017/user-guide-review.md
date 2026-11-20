# Rà User_Guide theo deck bản cuối: Phần Semgrep, A05 và A10 (An, 20/11/2026)

Việc W09 trong `admin/Roadmap_W06-W12.md` (bản lùi lịch 20/11): "Rà User_Guide cho khớp slide (mỗi người mục của mình)". Mục của An: `report/User_Guide.md` §2.2, §3.1, §4.2, §4.5.1, §4.5.3.

**Đối chiếu với:** Deck 46 slide `slides/deck/content.js` trên `main` (commit `577e38f`, Ngọc dựng 13/11): Phần 2 "Semgrep" (6 slide), 3 slide A05 và A10 ở phần 5, slide "Record & Playback, Data-driven, Checkpoints", kể cả speaker notes; `scripts/semgrep_eshop_rules.yaml`, `scripts/tests/`, `scripts/poc_injection.py`; `eshop-sut/backend/server.js` (dòng 142, 144, 149, 390–391); `admin/weekly/W08/23120017/semgrep_rerun_13-11.txt` (lần chạy lại 13/11 bằng `semgrep/semgrep:1.180.0`, có đo thời gian); `admin/weekly/W04/23120017/semgrep_triage.md` §4. Các lệnh grep của slide A05, A10 chạy lại ngày 20/11: Vẫn ra `server.js:144`, 4 sink, 14 callback, không có `BEGIN/ROLLBACK/COMMIT`.

**Kết quả:** Các con số trong 5 mục khớp với slide và lần chạy lại: 75 rule / 50 file / 3 finding `hardcoded-jwt-secret` (`server.js:51`, `:105`, `test_profile.js:4`); 20 finding custom rule (1 + 4 + 15, danh sách 15 dòng lộ lỗi khớp output 13/11); `server.js:142/144/149`; 4 sink XSS; 14 callback bỏ qua `err`; CVE, CWE, PoC 5/5. 7 chỗ đã sửa trong User_Guide (nhánh `an/w09`):

| # | Mục | Chỗ lệch | Đã sửa |
| --- | --- | --- | --- |
| 1 | §4.2 | Lệnh chạy custom rule chỉ có bản pip; §2.2, §3.1, notes slide "Three steps: Install, scan, read" và clip `semgrep_04` cảnh 4 dùng Docker ghim bản 1.180.0 | Lệnh Docker (`MSYS_NO_PATHCONV=1`, `$(pwd -W)`, `-w /src`, `--metrics=off`) đúng như lần chạy 13/11; giữ 1 dòng bản pip |
| 2 | §4.2 | Không có phần kiểm rule, trong khi notes slide "Our own rules catch what the ruleset missed" ghi nguồn User_Guide §4.1, §4.2 cho `semgrep --test` 2/2 và 1/1; slide "Record & Playback" (dòng Checkpoints) và video `semgrep_05` dùng `--test` và `--error` | Thêm đoạn "Test the rules": Nhãn `// ruleid:` / `// ok:`, 2 lệnh `--test` (mỗi lệnh một file, cả thư mục thì lỗi `IndexError`) → 2/2, 1/1; thêm `--error` thì exit 1 để CI chặn merge; minh chứng `scripts/tests/test_output.txt`, `semgrep_rerun_13-11.txt` |
| 3 | §4.5.1 bước 3 | Ghi "Exact commands: `scripts/poc_fix_comparison.md`" nhưng file đó không có lệnh grep; slide A05 lấy lệnh từ `semgrep_triage.md` §4 | Ghi thẳng 2 lệnh grep của slide (chạy trong `eshop-sut/`) và kết quả mong đợi, giá trị mỗi sink in ra; trỏ sang `semgrep_triage.md` §4 |
| 4 | §4.5.3 bước 3 | Chỉ mô tả bằng lời; slide A10 có lệnh cho cả 3 bước | Thêm `curl` gửi `search='`, lệnh `grep -A1 … \| awk … \| wc -l` (→ 14), `grep -nE "BEGIN\|ROLLBACK\|COMMIT"` (không ra gì); ghi chú `/err/` lỏng chỉ ra 10/14 (§5 dòng 2) |
| 5 | §4.5.3 bước 6 | Câu "`:391` dereferences `result` before the callback at `:390` checks `err`" sai: Dòng 390 chính là callback và callback không kiểm `err` | Sửa: Callback ở `server.js:390` nhận `err` nhưng `:391` đọc `result.usage_count` mà không kiểm, nên truy vấn lỗi thì server ném exception |
| 6 | §2.2 | Lệnh Docker mẫu quét cả `eshop-sut/`; §3.1 và slide quét 3 thư mục | Đổi sang 3 thư mục `backend`, `frontend-web`, `frontend-admin` (ghi chú §3.1) |
| 7 | §3.1 | Không nói lệnh quét mất bao lâu; slide (thẻ "Sees": "in seconds") và kịch bản video ("vài giây") làm người mới tưởng chạy tức thì | Thêm câu: Qua Docker Desktop trên Windows quét `p/owasp-top-ten` mất khoảng 2,5 phút (2m28s), custom rule khoảng 3 phút (3m12s), đo bằng `time` ngày 13/11; thêm `--metrics=off` vẫn ra 75 / 50 / 3 |

**Không sửa:**
- Số dòng credential: Slide A05 PoC ghi 6 dòng (lần chạy 23/10), DB vừa reseed ra 2 dòng; User_Guide không ghi con số này.
- Paper A10 (§4.5.3 bước 5): Notes slide A10 ghi paper ICSE 2023 không có code và nhóm đề xuất ESSS; chờ nhóm chốt paper (Roadmap mục 4.3) rồi mới ghi vào User_Guide.

**Cần Ngọc:**
- Checkpoint của Semgrep đang ghi 3 cách (`demo/video-script.md` §5 mục 8): §4.1 ghi Checkpoint là bước `check` của `scripts/poc_injection.py`; slide "Record & Playback" ghi `semgrep --test`; video `semgrep_05` ghi mã thoát `--error`. §4.2 nay có cả `--test` và `--error`; đề xuất chốt Data-driven = `semgrep --test` trên dòng có nhãn, Checkpoint = mã thoát `--error`, rồi sửa §4.1 (mục của Ngọc) và slide cho khớp.
- Thẻ "Sees" của slide "Fast on code patterns, blind to business rules" ghi "The whole codebase in seconds": Trên máy nhóm là 2,5–3 phút (góp ý D7 tuần W08).
- Xuất lại `report/User_Guide.pdf` sau khi PR này merge.
