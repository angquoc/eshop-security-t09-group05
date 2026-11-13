# Góp ý deck bản cuối: Phần OWASP ZAP và A01 (Hương, 13/11/2026)

File được góp ý: Deck 46 slide `slides/deck/content.js` trên nhánh `ngoc/chapter-tools` (commit `b88490f`, Ngọc dựng 13/11), đọc qua bản sinh ra `slides/Seminar_Slides_final.md` (EN và VI sinh từ cùng nguồn nên góp ý áp dụng cho cả hai).
Phần của Hương: Phần 3 "OWASP ZAP" (5 slide), 3 slide A01 ở phần 5, và các slide chung có dòng về ZAP ("Which way finds which kind of bug", "Record & Playback, Data-driven, Checkpoints", "Demo videos").
Theo `admin/Roadmap_W06-W12.md` mục 3, Hương không sửa thẳng `slides/`: Các ý dưới đây được dán vào PR `ngoc/chapter-tools` dưới dạng comment; Ngọc sửa trong `content.js` và dựng lại deck.

**Cách kiểm:** Mọi lệnh và con số trên slide và trong speaker notes được đối chiếu với `scripts/zap/` (`a01_access_control.yaml`, `a01_bola_orders.csv`, `run_a01.sh`, `password_in_response.js`, `fix_a01.patch`), output trước và sau bản sửa (`scripts/zap/out/before/`, `out/after/`), `eshop-sut/backend/server.js` (EShop commit `85af3ba`), `report/User_Guide.md` §2.3, §3.2, §4.3, §4.5.2, §5, §6 và `admin/weekly/W04/23120046/zap_triage.md`.

**Kết luận:** Nội dung và con số đúng; 3 failure mode của ZAP khớp User_Guide §5 và §4.3. 7 ý: 3 ý nên sửa (N1, N2, N3), 4 ý nhỏ.

## Nên sửa

| # | Slide | Vấn đề | Đề xuất |
| --- | --- | --- | --- |
| N1 | Notes của "Three steps: Install, baseline, read", "Checkpoint: Write down the safe answer", "A01: Ask of every route: Who may call it?" | Lệnh ZAP chỉ chắc chạy được trên Linux; repo chưa có lần chạy nào trên Windows. Notes ghi "Git Bash" nhưng lệnh dùng `-v "$PWD":/zap/wrk` không có `MSYS_NO_PATHCONV=1` và `$(pwd -W)` (notes của Semgrep có). `--network host` trên Docker Desktop không chạy mặc định, trong khi URL `localhost` viết cứng trong `a01_access_control.yaml`. `run_a01.sh` cần `bash`, `curl`, `python3`, `node`, nhưng notes không ghi | Ghi rõ lệnh đã chạy trên Linux; thêm cho Windows: `MSYS_NO_PATHCONV=1 ... -v "$(pwd -W)":/zap/wrk`, bật host networking của Docker Desktop hoặc dùng `host.docker.internal` thay cho `localhost`, và liệt kê công cụ cần có. Nhờ An hoặc Ngọc chạy thử một lần trên Windows |
| N2 | "A01: Ask of every route: Who may call it?" (bước 2), "After the fix: Same command, no mismatch", notes của "Checkpoint: ..." | `scripts/zap/run_a01.sh` không kèm tham số ghi output vào `scripts/zap/out/`, cạnh output trước và sau đã commit: Người làm theo sẽ thấy file lạ trong repo | Ghi lệnh kèm thư mục output: `scripts/zap/run_a01.sh eshop-sut /tmp/zap_run` |
| N3 | "Demo videos: Install and run each tool" (cần nhóm chốt) | Slide ghi 4 video ("Install Semgrep and OWASP ZAP", "Semgrep on EShop", "OWASP ZAP on EShop", "AI on EShop"), trong khi kịch bản `demo/video-script.md` có 22 video riêng theo quyết định họp 3/11 (mỗi demo một video, có video cài đặt riêng) | Giữ 4 nhóm nhưng mỗi nhóm trỏ tới các video tương ứng trong playlist (nhóm 1 = `semgrep_02`, `zap_02`; nhóm 2–4 = các video còn lại của từng tool, cộng `theory_01`), kèm QR của playlist (kịch bản mục 5.2) |

## Nhỏ

| # | Slide | Vấn đề | Đề xuất |
| --- | --- | --- | --- |
| N4 | Notes của "PoC: Before the fix, ZAP shows all 5 bugs" | "The data-driven job also read 4 of 10 orders of another user" dễ hiểu là người kia có 10 đơn. Thực tế: CSV có 10 dòng; user test đọc được cả 4 đơn của admin (1, 3, 4, 6); 2 đơn của chính user test (2, 5) trả 200 là đúng | "... read all 4 of the admin's orders (10 CSV rows, 4 checkpoint mismatches; the test user's own orders 2 and 5 correctly return 200)" |
| N5 | Notes của "A01: Ask of every route: Who may call it?", lỗi #1 | `:100–110` là middleware `authenticateToken`, không phải route admin | Thêm dòng các route admin: `:199`, `:249–269`, `:457–525` |
| N6 | "Three steps: Install, baseline, read" (bản `.md`) | Trường `cmd` xuống dòng để vừa ô trên PPTX; bản `.md` ghép lại thành dấu cách nên lệnh bị hỏng nếu chép: `ghcr.io/zaproxy/ zaproxy:stable`, `http://localhost:3000 /api/products` (Semgrep, AI cũng vậy: `ai_triage/ build_semgrep_input.py`, `backend/ server.js`) | Khi sinh `.md`, ghép dòng không thêm dấu cách; hoặc ghi một câu "lệnh đầy đủ ở notes" |
| N7 | "Record & Playback, Data-driven, Checkpoints" (slide chung, cột Semgrep; An và Ngọc chốt) | Checkpoint của Semgrep đang ghi ba cách ở ba nơi: Slide = `semgrep --test` (2/2, 1/1); kịch bản `semgrep_05` = mã thoát `--error`; User_Guide §4.1 = bước `check` PASS/FAIL của `scripts/poc_injection.py` | Chốt một cách rồi sửa slide, kịch bản và User_Guide cho khớp (kịch bản mục 5.8) |

## Góp ý bản 12/11 không còn áp dụng

Deck 13/11 đã bỏ `slides/chapters/`; các ý đã gửi cho bản 12/11 (`zap.md`, `audit_a01.md`) được xử lý như sau:

- Lệnh cho Windows (Z1), `run_a01.sh` không kèm thư mục output (Z2), bảng PoC A01 "4/10 readable" (A1), dòng `:100–110` (A2): Vẫn còn, chuyển thành N1, N2, N4, N5 ở trên.
- "3 of 16" so với tổng WARN 15 (Z3): Đã ổn; slide baseline giờ ghi 10 + 6 loại alert.
- Bản trích CSV có chú thích `#` (Z4): Không còn slide data-driven riêng.
- Lỗi cài hay gặp trên slide cài đặt (Z5): Không còn áp dụng, vì slide để trình chiếu (quyết định 13/11); notes đã có ghi chú `/api/products` và `host.docker.internal`.
- Slide video của chương (Z6): Thay bằng slide video chung, xem N3.

## Đã kiểm, đúng

- "Sees real responses, not who may do what": Khớp User_Guide §1.3, §2.3.
- "Baseline: Header warnings, no access bugs": Ảnh cắt từ `report/img/zap/03_`, `04_`; web 10 loại alert (High 0, Medium 2, Low 4, Informational 4), API 6 loại; 45 URL, 9 WARN; 3/16 false positive; spider API chỉ tới `/`, `/api`, `/api/products` (User_Guide §3.2, `zap_triage.md`).
- "Checkpoint: Write down the safe answer": Đoạn YAML khớp `a01_access_control.yaml` dòng 30–35 (header dạng danh sách); ảnh `Expected 403, received 200`.
- "When ZAP results can mislead": Baseline sạch nhưng 5 lỗi khai thác được; baseline chỉ gửi GET, không đăng nhập, không tới checkout và coupon (User_Guide §5 dòng 6); plan gửi nguyên chữ `${USER_TOKEN}`, phòng bằng positive control (§4.3, §6).
- "A01: Ask of every route": Lệnh `grep` ra 31 route; dòng 167, 344 không có `authenticateToken`, dòng 494 có `authenticateToken` nhưng không kiểm role; `curl` với token user ra 200.
- "PoC: Before the fix": 6 checkpoint lệch phủ lỗi #1–#4, `role = admin`; alert High "Password field exposed in API response" ở `/api/users/me` (`scripts/zap/out/before/`).
- "After the fix": Đoạn patch đúng dòng 17–21 và 35 của `fix_a01.patch` (51 dòng thay đổi: 29 thêm, 22 bỏ); output `Automation plan succeeded!`, `10 rows, 0 checkpoint mismatches`, `role = user` khớp `scripts/zap/out/after/zap_a01_run.txt`.
- "Which way finds which kind of bug" (dòng A01) và cột OWASP ZAP của "Record & Playback, Data-driven, Checkpoints" (7 request, CSV mỗi dòng một đơn, mã mong đợi cho mỗi request): Khớp User_Guide §4.1, §4.3, §4.5.2.
