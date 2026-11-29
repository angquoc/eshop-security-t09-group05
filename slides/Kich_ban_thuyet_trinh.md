# Kịch bản thuyết trình (buổi T4 2/12/2026)

Bản 29/11/2026, soạn theo deck HTML 105 slide `slides/Seminar_Slides_vi.html`, gồm chương Injection mới của An (PR #46) và chương ZAP mới của Hương (PR #48). Số slide trong file này là số ở góc phải dưới của deck đó. An, Hương sửa lời và lệnh phần của mình.

- Lời nói bằng tiếng Việt, thuật ngữ của tool (finding, rule, checkpoint, triage) giữ tiếng Anh nhưng giải thích ngay lần đầu nói.
- Mỗi lỗ hổng đi theo cùng một mạch với deck: Công cụ cần đặc điểm gì, chọn công cụ nào, demo trên máy, kết quả, best practice.
- Phần demo lấy màn hình tool làm chính: Chỉ vào từng phần đang hiện trên màn hình và nói nó là gì, tool đang làm gì, để làm gì. Người chưa dùng tool nào cũng phải theo được.
- Lời nói là gợi ý để nói tự nhiên, không cần đọc thuộc. Mốc giờ là đề xuất, chỉnh sau khi bấm giờ thật.

## 1. Khung thời gian

- Nhóm T09 kia không trình bày nữa, nên Group05 tự nói phần lý thuyết chung. **Group05 có 30 phút, gồm lý thuyết, demo, activity và Q&A**, lố được 5 đến 10 phút.
- Chia: Lý thuyết: 7 phút 25 giây | Lỗ hổng 1: 2 phút 28 giây | Lỗ hổng 2: 2 phút 32 giây | Lỗ hổng 3: 9 phút 20 giây | Lỗ hổng khác: 1 phút | Tổng kết: 45 giây | Activity: 5 phút | Q&A: 1 phút 30 giây. Tổng kết đặt trước activity. Mốc giờ tính theo tốc độ nói 210 tiếng một phút cộng thời gian thao tác, chưa bấm giờ thật.
- Live demo trên terminal và IDE thật, không phát video thay cho live. Mỗi phần demo có output đã lưu và video làm dự phòng nếu mất mạng hoặc lệnh lỗi.
- Rule of pairing: Buổi demo có ít nhất 1 tính năng tool truyền thống + 1 tính năng AI.

### Cách chiếu deck

- Mở `slides/Seminar_Slides_vi.html` bằng Chrome, giữ nguyên thư mục `slides/` (deck cần `fonts/`, `img_html/`, `deck/img/`).
- Nhấn `F` để toàn màn hình, nhấn `M` để chỉ chiếu slide chính. Mũi tên phải đi lần lượt qua 44 slide: 1 đến 14, 17, 24 đến 29, 33, 39, 43, 48, 49, 58, 67, 70, 72, 73, 74, 78, 82, 83, 90 đến 94, 96, 97, 99, 105.
- Slide 33 và 58 ghi các bước của demo. Nội dung này làm trên máy thật, nên chỉ bấm lướt qua khi quay lại deck; lệnh lỗi thì chiếu chúng làm dự phòng.
- Không nhấn `N` khi đang chiếu: Ghi chú người nói sẽ hiện lên màn hình.
- Mở một slide ngoài đường chính: Thêm `#số` vào cuối địa chỉ, ví dụ `#87`, rồi nhấn F5. Trở lại đường chính thì nhấn `M`.
- Không mở được HTML thì dùng `slides/Seminar_Slides_vi.pptx` hoặc `slides/Seminar_Slides_vi.pdf`, cùng số slide. Hai bản này không có phím `M`: Gõ số slide rồi Enter (PowerPoint) hoặc nhảy trang (PDF).

## 2. Phân vai

| Vai | Người | Ghi chú |
| --- | --- | --- |
| Lý thuyết, Lỗ hổng 3 (AI), lỗ hổng khác, tổng kết | Ngọc | |
| Lỗ hổng 1 (Semgrep) | An | Bấm giờ khi không trình bày |
| Lỗ hổng 2 (ZAP) | Hương | Bấm giờ khi không trình bày |
| Điều phối activity | Ngọc | An, Hương đi hỗ trợ các bạn |
| Q&A | Cả nhóm | Câu hỏi về tool nào thì người phụ trách tool đó trả lời |

Mỗi người phải tự demo được cả phần của mình mà không cần người khác (Briefing S3).

## 3. Dàn ý

| Thời gian | Phần | Người | Slide chiếu | Màn hình demo | Dự phòng |
| --- | --- | --- | --- | --- | --- |
| 0:00 đến 7:25 | Lý thuyết | Ngọc | 1 đến 14 | | |
| 7:25 đến 9:53 | Lỗ hổng 1: Injection | An | 25, 26, rồi 39, 43 | Terminal có output ruleset OWASP và custom rule; VS Code `server.js:144` và file rule | Output đã lưu; slide 31, 33, 35 |
| 9:53 đến 12:25 | Lỗ hổng 2: Broken Access Control | Hương | 48, 49, rồi 67, 70 | Report baseline trên trình duyệt; VS Code file plan và file CSV; terminal chạy plan trước và sau bản sửa | Output đã lưu `scripts/zap/out/before/`, `after/`; slide 52, 59, 61, 66, 68 |
| 12:25 đến 21:45 | Lỗ hổng 3: Insecure Design | Ngọc | 72, 73, 74, 78, demo, 82, rồi 90 | Claude Code chạy 4 skill; terminal chạy ca kiểm trước và sau bản sửa | Kết quả skill đã lưu; slide 80, 81, 86, 87, 88 |
| 21:45 đến 22:45 | A10, A09, SSRF | Ngọc | 91 đến 94 | | Cắt đầu tiên khi trễ giờ (mục 6) |
| 22:45 đến 23:30 | Tổng kết | Ngọc | 96, 97 | | |
| 23:30 đến 28:30 | Activity (Kahoot) | Ngọc điều phối | 99 | Kahoot ở màn hình người tổ chức | Bản in worksheet |
| 28:30 đến 30:00 | Q&A | Cả nhóm | 105 | | Phần lố dồn vào đây |

Không chiếu, để GV và lớp tự đọc, mở ra khi có câu hỏi:

- Không phải cảnh báo nào cũng là lỗi: Slide 15.
- Loại lỗ hổng, dấu hiệu, cách tiếp cận của từng lỗi: Slide 16, 18 đến 23; 44 đến 47 và 50 đến 57; 71, 75, 76.
- Cài đặt, các demo còn lại, cách sửa, giới hạn của từng công cụ.
- Cách làm ZAP từng bước không cần script: Slide 57 đến 66.
- Từng bước của 4 skill: Slide 77 đến 88.
- Video demo: Slide 98. Tài liệu tham khảo: Slide 100 đến 104.

## 4. Chuẩn bị trước buổi

Làm xong trước khi Group05 lên (buổi trình bày thật: T3 1/12 kiểm thiết bị theo Roadmap).

- [ ] Máy chiếu và máy demo: ⏳ Chốt mỗi người demo trên máy mình (đổi dây HDMI giữa các phần) hay dùng chung một máy. Đổi máy thì mỗi máy đều mở sẵn deck ở slide đầu phần mình (`#17`, `#48`, `#72`) và đã nhấn `M`.
- [ ] Deck: Đã thử `F`, `M` và cả 44 slide trên máy chiếu thật.
- [ ] Terminal, VS Code, trình duyệt phóng chữ to (Ctrl + dấu cộng) để cuối phòng đọc được output.
- [ ] Mạng ổn định (Claude cần mạng; Semgrep ruleset OWASP tải từ registry).
- [ ] Docker Desktop đang chạy, đã tải sẵn image: `semgrep/semgrep:1.180.0`, `ghcr.io/zaproxy/zaproxy:stable`.
- [ ] EShop backend chạy ở `:3000`, database vừa reseed:

    ```bash
    cd eshop-sut/backend && node database.js && node server.js
    ```
- [ ] `eshop-sut` đang ở bản còn lỗi: `git -C eshop-sut status` không có thay đổi (chưa áp `fix_a01.patch`).
- [ ] An: Chạy sẵn 2 lệnh quét (mục 5.2) ở 2 cửa sổ Git Bash trước giờ Group05 lên, để nguyên output. VS Code mở sẵn 2 tab: `eshop-sut/backend/server.js` (dòng 142) và `scripts/semgrep_eshop_rules.yaml`.
- [ ] Hương: Trình duyệt mở sẵn `admin/weekly/W04/23120046/zap_baseline_api.html`. VS Code mở sẵn 2 tab: `scripts/zap/a01_access_control.yaml`, `scripts/zap/a01_bola_orders.csv`. Git Bash ở thư mục gốc repo, gõ sẵn lệnh `run_a01.sh`; một terminal riêng cho backend.
- [ ] Ngọc: Một thư mục thử riêng chỉ có code EShop, đặc tả và 4 skill (cách cài ở `scripts/skills/README.md`), không có danh sách lỗi của nhóm để AI không đọc được đáp án. Mở thư mục đó bằng VS Code, xóa file ca kiểm và file sửa của lần trước. Claude Code (Opus 5.5) mở 2 phiên: Phiên 1 dán sẵn lệnh phân loại (chưa Enter), phiên 2 để trống. Hai terminal ở thư mục thử. Mở sẵn tab: `README.md` của EShop (dòng 110), `semgrep/13_canh_bao.md`, và các kết quả đã lưu để dự phòng.
- [ ] Activity: Bộ 8 câu đã nhập vào Kahoot, có đủ ảnh, đã chơi thử; tài khoản cho đủ số người của lớp; một tab trình duyệt đã đăng nhập Kahoot, mở sẵn bộ câu hỏi (chưa bắt đầu ván); có bản in worksheet.
- [ ] Dự phòng: Mở sẵn trong tab các file output đã lưu (bảng ở mục 3) và video offline.

## 5. Lời nói và thao tác từng phần

### 5.1 Lý thuyết (0:00 đến 7:25, Ngọc)

Mỗi slide ghi ý chính. Lời nói đầy đủ ở kịch bản riêng của Ngọc.

| Giờ | Slide | Ý chính |
| --- | --- | --- |
| 0:00 đến 0:09 | 1 "Security Testing" | Chào thầy và các bạn, giới thiệu chủ đề |
| 0:09 đến 0:35 | 2 "Nội dung buổi hôm nay" | Hai phần: Lý thuyết, rồi demo trên EShop bằng các công cụ đó; cuối buổi có quiz |
| 0:35 đến 1:12 | 3 Kiểm thử bảo mật là gì | Kiểm thử chức năng hỏi người dùng làm đúng việc thì có chạy không; kiểm thử bảo mật hỏi người dùng cố làm việc bị cấm thì có bị chặn không |
| 1:12 đến 1:47 | 4 Các khái niệm | Vulnerability, payload, exploit, PoC, finding, false positive, triage |
| 1:47 đến 2:16 | 5 Sáu nguyên tắc | Mỗi test bảo mật kiểm một trong sáu nguyên tắc |
| 2:16 đến 2:51 | 6 OWASP Top 10 | OWASP là cộng đồng mở; Top 10 là 10 nhóm lỗi web phổ biến và nguy hiểm nhất, bản 2025 |
| 2:51 đến 3:47 | 7 OWASP Top 10:2025, năm mục của nhóm | Đi nhanh qua 10 mục, dừng ở năm ô màu đậm nhóm phụ trách; SSRF nay thuộc A01 |
| 3:47 đến 4:21 | 8 Bốn cách kiểm | SAST, SCA, DAST, IAST, mỗi cách ở một bước của vòng đời phần mềm; shift-left |
| 4:21 đến 4:53 | 9 Ba người kiểm tra một ngôi nhà | SAST đọc bản vẽ, DAST thử từng cánh cửa, AI đối chiếu hợp đồng; kết luận cuối là của người kiểm thử |
| 4:53 đến 5:21 | 10 Cùng một lỗi, hai cách thấy | SAST chỉ ra dòng 144, DAST chứng minh lỗi khai thác được |
| 5:21 đến 5:51 | 11 Công cụ của từng cách kiểm | Nhóm chọn Semgrep và ZAP vì miễn phí, chạy trên máy, chạy lại được; AI hỗ trợ chứ không thay thế |
| 5:51 đến 6:07 | 12 Cài đặt bằng Docker | Mỗi công cụ hai lệnh: Tải image, kiểm phiên bản |
| 6:07 đến 6:41 | 13 Trách nhiệm trong team | Developer, Tester, Security team, SOC; EShop gần như không ghi log nên SOC không thấy gì |
| 6:41 đến 7:25 | 14 Năm bước kiểm thử một ứng dụng web | Hiểu yêu cầu, liệt kê chỗ nhận dữ liệu, đặt câu hỏi theo OWASP, dùng công cụ thu hẹp chỗ cần xem, chứng minh bằng request thật rồi sửa và chạy lại; luôn bắt đầu từ yêu cầu |

Chuyển cho An (7:25): "Sau đây là lỗi thứ nhất, do An trình bày."

### 5.2 Lỗ hổng 1: Injection, công cụ Semgrep (7:25 đến 9:53, An)

**Trước giờ lên** (Git Bash, thư mục gốc repo, chạy ở 2 cửa sổ riêng).

Cửa sổ 1, ruleset OWASP có sẵn:

```bash
MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src semgrep/semgrep:1.180.0 \
  semgrep scan --metrics=off --config p/owasp-top-ten \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
```

Kết quả phải thấy ở cuối: `Ran 75 rules on 50 files: 3 findings.`

Cửa sổ 2, rule nhóm tự viết:

```bash
MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src semgrep/semgrep:1.180.0 \
  semgrep scan --metrics=off --config scripts/semgrep_eshop_rules.yaml \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
```

Kết quả phải thấy ở cuối: `Ran 3 rules on 25 files: 20 findings.`

Thời gian đã đo, chạy hai lệnh cùng lúc: Khoảng 30 giây mỗi lệnh (24/11, máy Ngọc). Số đo cũ là 2,5 đến 3 phút mỗi lệnh. Máy demo chạy dưới 60 giây thì gõ Enter lại ở cửa sổ 2 ngay khi bắt đầu slide 25 để lớp thấy lệnh chạy thật; lâu hơn thì dùng output chạy sẵn.

**7:25 đến 7:47** Slide 25 "Công cụ tìm Injection cần có đặc điểm gì?".

> "Lỗi đầu tiên là Injection. Nhóm đọc tài liệu OWASP và các bài báo để rút ra năm tiêu chí chọn công cụ. Hai tiêu chí đầu là công cụ phải đọc được mã nguồn để chỉ ra dòng cần xem, và phải soát được mọi chỗ gọi database. Lý do là khi dùng app bình thường thì khó thấy lỗi này, còn đọc code thì nhìn một dòng là nhận ra."

**7:47 đến 7:59** Slide 26 "Chọn công cụ tìm Injection cho EShop".

> "Trong sáu công cụ ở đây, nhóm dùng Semgrep vì nó đạt tiêu chí 1, 2, 5 và chạy được ngay trên máy mình. Một số công cụ khác không hợp với EShop, ví dụ Splendor chỉ dùng cho PHP."

**7:59 đến 8:24** Cửa sổ 1. Chỉ vào dòng lệnh, rồi khung "Scan Summary", rồi phần finding.

> "Semgrep tìm lỗi bằng các rule. Mỗi rule mô tả một kiểu viết code nguy hiểm. Đoạn code nào giống mô tả đó thì Semgrep báo, và mỗi lần báo gọi là một finding."
>
> "Lệnh này chạy bộ rule OWASP có sẵn. Kết quả là 3 finding, và cả ba đều nói về cùng một khóa ký token bị viết thẳng trong code. Semgrep đã đọc 50 file nhưng không báo lỗi Injection nào."

**8:24 đến 8:54** VS Code, `eshop-sut/backend/server.js` dòng 142 và 144, rồi tab `scripts/semgrep_eshop_rules.yaml`.

> "Thật ra có lỗi Injection ở đây. Dòng 142 lấy nội dung người dùng gõ vào ô tìm kiếm, rồi dòng 144 ghép thẳng nội dung đó vào câu SQL. Nhóm biết lỗi này từ lúc đọc code cùng AI. Nhóm thử 13 bộ rule công khai thì chỉ một bộ bắt được, nên nhóm tự viết rule, có Claude hỗ trợ."
>
> "Đây là file rule. Dòng `pattern-regex` mô tả kiểu code cần tìm, là câu SQL có biến được chèn thẳng vào bên trong."

**8:54 đến 9:19** Cửa sổ 2. Chỉ vào từng phần của finding SQL injection (dòng 144), rồi khung "Scan Summary".

> "Đây là kết quả khi chạy rule của nhóm. Trên cùng là tên file và tên rule. Tiếp theo là phần giải thích lỗi và cách sửa. Cuối cùng là dòng 144, đúng dòng code bị lỗi."
>
> "Tất cả có 20 finding: 1 chỗ bị SQL injection, 4 chỗ in thẳng HTML nên có thể bị chèn script, và 15 chỗ gửi lỗi SQL về cho người dùng, thuộc mục A10."

**9:19 đến 9:38** Slide 39 "Một dấu nháy biến ô tìm kiếm thành cửa vào database" (bấm lướt qua slide 33).

> "Semgrep chỉ cho biết chỗ nghi ngờ, nên nhóm gửi request thật để kiểm. Gõ iPhone thì ra đúng 1 sản phẩm. Gõ một dấu nháy kèm điều kiện luôn đúng thì ra cả 5 sản phẩm. Ghép thêm bảng người dùng vào câu SQL thì lấy được email, mật khẩu và vai trò của họ."

**9:38 đến 9:53** Slide 43 "Nhóm rút ra gì khi dùng Semgrep".

> "Từ đó nhóm rút ra mấy điều chính. Semgrep không báo gì không có nghĩa là app an toàn, vì bộ rule có thể thiếu. Nên tự viết rule cho lỗi của dự án mình và test rule đó. Và phải thử khai thác thật rồi mới kết luận."

Dự phòng: Lệnh nào lỗi hoặc chưa chạy xong thì mở output đã lưu trong VS Code: `admin/weekly/W08/23120017/semgrep_rerun_13-11.txt` (ruleset OWASP), `admin/weekly/W08/23120017/semgrep_custom_rules_13-11.txt` (custom rule), và giải thích y như trên. Không mở được file thì chiếu slide 31, 33, 35.

### 5.3 Lỗ hổng 2: Broken Access Control, công cụ ZAP (9:53 đến 12:25, Hương)

Demo trên lớp dùng script của nhóm (`run_a01.sh`) cho vừa giờ. Slide 57 đến 66 hướng dẫn làm từng bước không cần script (Record & Playback, plan có checkpoint, Fuzzer, rule) để lớp tự làm lại sau; trên lớp không chiếu, chỉ mở khi có câu hỏi.

**Trước khi nói slide 48:** Nhấn Enter ở Git Bash (thư mục gốc repo, backend đang chạy) để ZAP chạy trong lúc nói hai slide đầu:

```bash
scripts/zap/run_a01.sh eshop-sut /tmp/zap_before
```

Kết quả phải thấy: Các dòng `Expected : 403 Received : 200`, `Expected : 401 Received : 200`, `Expected : 404 Received : 200`, `Expected : 400 Received : 200`; cuối cùng `data-driven BOLA: 10 rows, 4 checkpoint mismatches` và `role = admin`.

**9:53 đến 10:12** Slide 48 "Tiêu chí chọn công cụ".

> "Lỗi thứ hai là lỗi phân quyền: Người dùng làm được việc không đúng quyền của mình, vì server không kiểm tra người gửi request có được phép hay không. Đọc từng dòng code thì không thấy gì lạ, và server vẫn trả lời bình thường. Vì vậy công cụ phải gửi lại được cùng một request bằng nhiều tài khoản khác nhau, và phải biết ai được làm gì."

**10:12 đến 10:23** Slide 49 "Chọn công cụ cho EShop".

> "Nhóm dùng ZAP vì nó đạt bốn trong năm tiêu chí và chạy lại được nhiều lần. Một số công cụ khác không hợp với EShop, ví dụ RestTestGen cần file OpenAPI mà EShop không có."

**10:23 đến 10:44** Trình duyệt, tab `zap_baseline_api.html` (file đã lưu từ lần quét trước, không chạy lại trên lớp). Chỉ bảng Summary of Alerts và bảng Alerts.

> "Đây là kết quả quét baseline, kiểu quét tự động của ZAP. ZAP tự tìm các địa chỉ của app rồi xem server trả về gì, không gửi dữ liệu tấn công. Các cảnh báo ở đây đều về header. EShop có 5 lỗi phân quyền nhưng ZAP không báo lỗi nào, vì nó không biết ai được dùng chức năng nào."

**10:44 đến 11:10** VS Code, tab `scripts/zap/a01_access_control.yaml`, request STT1; rồi tab `a01_bola_orders.csv`.

> "Vì vậy nhóm phải ghi sẵn kết quả mong đợi để ZAP so sánh. Request này dùng tài khoản thường để xem danh sách user của admin. Dòng `responseCode: 403` nghĩa là server phải từ chối. Nếu server trả mã khác thì ZAP báo. Cách này gọi là checkpoint."
>
> "File CSV này ghi mười mã đơn hàng và kết quả mong đợi của từng đơn. ZAP gửi cùng một request cho từng dòng, cách này gọi là data-driven. Không có script thì làm bằng Fuzzer của ZAP, các bước ở slide 60."

**11:10 đến 11:32** Git Bash, output lần chạy đầu. Chỉ một dòng `Difference` của `/api/admin/users`, rồi các dòng cuối.

> "Đây là kết quả của lệnh mình vừa chạy. Dòng `Difference` cho biết mã mong đợi là 403 nhưng server trả về 200, nghĩa là tài khoản thường xem được danh sách user."
>
> "Với các đơn hàng, tài khoản thường xem được 4 đơn của admin. Dòng `role = admin` nghĩa là tài khoản thường đã tự đổi vai trò của mình thành admin."

**11:32 đến 11:49** Áp bản sửa, khởi động lại backend, chạy lại đúng lệnh, rồi chuyển sang deck, bấm lướt qua slide 58 tới slide 67 trong lúc chờ:

```bash
git -C eshop-sut apply ../scripts/zap/fix_a01.patch
# Terminal backend: Ctrl+C rồi chạy lại  node server.js
scripts/zap/run_a01.sh eshop-sut /tmp/zap_after
```

> "Bây giờ mình áp bản sửa vào EShop, khởi động lại backend, rồi chạy lại đúng lệnh lúc nãy."

**11:49 đến 12:03** Slide 67 "Kết quả chạy ZAP trên EShop" (bấm lướt qua slide 58).

> "Trong lúc chờ, đây là 5 lỗi vừa thấy, thuộc cả 3 dạng: Dùng được chức năng của admin, đọc được đơn hàng của người khác, và sửa hoặc xem được trường không được phép. Bốn lỗi đầu ZAP thấy nhờ checkpoint. Lỗi thứ năm, response trả cả mật khẩu, do rule nhóm tự viết báo."

**12:03 đến 12:11** Git Bash, output lần chạy sau.

Kết quả phải thấy: `Automation plan succeeded!`, `data-driven BOLA: 10 rows, 0 checkpoint mismatches`, `role = user`.

> "Sau khi sửa, ZAP báo `succeeded`, không còn chỗ nào sai, và vai trò vẫn là user."

**12:11 đến 12:25** Slide 70 "Best practices khi dùng ZAP".

> "Nhóm rút ra mấy điều chính. Baseline không báo lỗi không có nghĩa là app an toàn. Phải kiểm cùng một request bằng nhiều tài khoản khác nhau. Và sau khi gọi API, nên đọc lại dữ liệu xem server có lưu thay đổi hay không."

Sau buổi (không làm trên lớp): Trả EShop về bản còn lỗi bằng `git -C eshop-sut apply -R ../scripts/zap/fix_a01.patch` rồi khởi động lại backend.

Dự phòng: Mọi request đều ra 403 (token không được thay vào header) hoặc lệnh lỗi thì dừng, mở output đã lưu trong VS Code: `scripts/zap/out/before/zap_a01_run.txt`, `scripts/zap/out/after/zap_a01_run.txt`, và giải thích y như trên. Không mở được thì chiếu slide 59, 61, 68. Lần chạy sau chưa xong khi hết slide 67 thì mở output đã lưu `after/`.

### 5.4 Lỗ hổng 3: Insecure Design, công cụ AI (12:25 đến 21:45, Ngọc)

Demo chạy 4 skill trong `scripts/skills/`, trên thư mục thử riêng (mục 4). Lời nói đầy đủ ở kịch bản riêng của Ngọc; dưới đây là thứ tự, lệnh và ý chính.

**Trước khi nói slide 72:** Chuyển sang Claude Code phiên 1, nhấn Enter cho lệnh đã dán sẵn (chạy khoảng 35 giây), rồi quay lại Chrome:

```text
/phan-loai-canh-bao semgrep/13_canh_bao.md eshop
```

**12:25 đến 12:45** Slide 72 "Insecure Design là gì?".

> "Lỗi thứ ba là Insecure Design. Code chạy đúng như được viết, nhưng thiết kế cho phép làm điều quy tắc nghiệp vụ cấm. Dạng hay gặp nhất là lỗi nghiệp vụ, có ba kiểu: Giá trị, giới hạn và trình tự."

**12:45 đến 13:15** Slide 73 "Một lỗi nghiệp vụ trông như thế nào?".

> "Lấy lỗi đơn hàng 1 đồng. FR-08 nói backend phải tự tính tổng tiền. Hàm thanh toán lại lấy tổng tiền từ request rồi lưu thẳng. Gửi tổng tiền bằng 1 thì đơn lưu 1 đồng. Cách sửa là server tự tính tổng từ giá trong database."

**13:15 đến 13:30** Slide 74 "Công cụ tìm lỗi nghiệp vụ cần có đặc điểm gì?".

> "Công cụ phải đọc được quy tắc nghiệp vụ và so được với code. Semgrep và ZAP baseline không báo gì ở phần thanh toán, nên nhóm chọn AI."

**13:30 đến 13:50** Slide 78 "Bốn skill, mỗi skill làm một bước".

> "Nhóm đóng các prompt đã thử thành bốn skill, mỗi skill gọi bằng một lệnh. Skill đầu phân loại cảnh báo của Semgrep và ZAP. Ba skill sau tìm lỗi nghiệp vụ: So yêu cầu với code, viết ca kiểm, đề xuất bản sửa. AI chỉ đọc và viết file; người chạy và kết luận."

**13:50 đến 15:20** DEMO 1, phiên 1: Kết quả của `/phan-loai-canh-bao`.

- Chỉ dòng "Tóm tắt": Mỗi cảnh báo có nhãn lỗi thật, báo nhầm hoặc chưa đủ thông tin, kèm dòng code làm bằng chứng.
- Chỉ F10 (REAL): Chữ người dùng gõ bị ghép thẳng vào câu SQL ở dòng 144, chính là lỗi An vừa trình bày.
- Chỉ F3 (FALSE POSITIVE): Token gửi qua header, không có cookie, nên cảnh báo CSRF là báo nhầm.
- Chỉ phần gốc lỗi: 13 cảnh báo nhưng chỉ có 3 gốc lỗi phải sửa.

> "Lỗi nghiệp vụ thì Semgrep và ZAP không báo gì, nên không có cảnh báo để phân loại. Lúc này AI phải tự so yêu cầu với code. Đó là ba skill tiếp theo."

**15:20 đến 17:20** DEMO 2, phiên 2, chạy khoảng 37 đến 46 giây:

```text
/doi-chieu-yeu-cau FR-09 eshop/README.md eshop/backend
```

- Trong lúc chờ, mở `README.md` của EShop dòng 110: FR-09 là yêu cầu về mã giảm giá, năm điều kiện và công thức tính tiền giảm.
- Kết quả: Mỗi dòng một quy tắc, có kết luận và dòng code làm bằng chứng. Đọc năm lỗi: Ngưỡng dùng `>` thay `>=`; thiếu kiểm đăng nhập; công thức phần trăm ra số âm; lượt dùng chỉ đếm khi client gửi `user_id`; checkout lưu thẳng tổng tiền client gửi.
- Chỉ phần "Phạm vi đã đọc": Skill tự nói phần nào đã đọc, phần nào chưa. Tất cả mới là giả thuyết.

**17:20 đến 17:35** Slide 82 "AI chỉ ra năm chỗ code lệch yêu cầu".

> "Semgrep và ZAP baseline không báo lỗi nào trong năm lỗi này. Nhưng đây mới là giả thuyết của AI, phải kiểm bằng request thật."

**17:35 đến 18:25** DEMO 3, vẫn phiên 2:

```text
/viet-poc FR-09
```

> "Skill biến mỗi lỗi thành một ca kiểm, kết quả mong đợi tính từ yêu cầu. Có một ca đối chứng phải đạt. Cả bộ lưu thành file, nên chạy lại y hệt được (Record & Playback), thêm ca thì thêm một mục (Data-driven), mỗi bước có kết quả mong đợi (Checkpoint). Skill chỉ viết file, người chạy là em."

**18:25 đến 19:15** DEMO 4, terminal thứ nhất ở thư mục thử:

```text
python .claude/skills/viet-poc/chay_poc.py poc/FR-09.json --cho-phep-doi-du-lieu
```

Kết quả phải thấy: `1 đạt, 5 không đạt, 0 không kết luận`.

> "Ca đối chứng đạt nên kết quả đáng tin. Năm ca không đạt: Đơn đúng 300 nghìn bị từ chối, không đăng nhập vẫn áp được mã, giảm âm 4 triệu rưỡi, hết lượt vẫn áp được, và đơn lưu số tiền client gửi. Năm ca không đạt nghĩa là cả năm lỗi có thật."

**19:15 đến 20:45** DEMO 5, vẫn phiên 2:

```text
/de-xuat-sua FR-09 poc/FR-09.json eshop/backend. Đã chạy PoC: Ca đối chứng đạt, 5 ca còn lại không đạt.
```

> "(Trong lúc chờ) Nguyên tắc sửa: Giá trị nào ảnh hưởng tới tiền hoặc quyền thì server phải tự tính."
>
> "(Khi có kết quả) Ngưỡng đổi thành lớn hơn hoặc bằng, công thức chia 100, checkout tính lại tổng theo giá trong database. Skill tự cảnh báo app mobile sẽ không áp được mã vì chưa gửi token, nên người phải duyệt bản sửa."

**20:45 đến 21:25** DEMO 6: Áp bản sửa vào một bản sao EShop ở cổng khác, chạy lại đúng file ca kiểm.

Kết quả phải thấy: `6 đạt, 0 không đạt`.

> "Cùng file ca kiểm lúc nãy, chạy trên bản đã sửa: Cả sáu ca đạt."

**21:25 đến 21:45** Slide 90 "Nhóm rút ra gì khi dùng AI" (thêm `#90` vào địa chỉ, F5; từ đây mũi tên phải đi tiếp đường chính).

> "Tóm lại, phải đưa đủ yêu cầu và code, cho phép AI nói chưa đủ thông tin, và kết luận nào cũng phải kiểm lại bằng request thật."

Slide 83 nằm trên đường chính, nhưng DEMO 4 đã cho thấy lỗi thanh toán nên đi thẳng tới slide 90.

Dự phòng: Skill chạy quá 60 giây hoặc mất mạng thì mở kết quả đã lưu (phân loại, đối chiếu, đề xuất sửa), nói rõ đây là kết quả đã lưu. Không mở được thì chiếu slide 80, 81, 86, 87, 88 (ảnh chụp từ lần chạy thật).

### 5.5 A10, A09, SSRF (21:45 đến 22:45, Ngọc)

Phần này cắt đầu tiên khi trễ giờ (mục 6).

**21:45 đến 21:52** Slide 91 "A10, A09 và SSRF".

> "Ngoài ba lỗ hổng chính, nhóm còn kiểm ba mục nữa."

**21:52 đến 22:07** Slide 92 "A10: Khi app xử lý lỗi sai cách".

> "A10 là xử lý lỗi sai. Kẻ tấn công cố tình làm app lỗi để xem nó lộ ra gì. Gửi một dấu nháy vào ô tìm kiếm thì EShop trả nguyên thông báo lỗi SQLite. Nhóm còn tìm thấy 14 chỗ nhận lỗi rồi bỏ qua, và phần import CSV không có transaction."

**22:07 đến 22:27** Slide 93 "A09: Bị tấn công mà không ai biết".

> "A09 là không ghi log, không cảnh báo. Server chỉ có một dòng log lúc khởi động. Chạy PoC của lỗ hổng 3 xong, console vẫn chỉ có 3 dòng khởi động. Công cụ quét chỉ báo code đang có, không báo code bị thiếu."

**22:27 đến 22:45** Slide 94 "SSRF: Mượn server gọi vào mạng nội bộ".

> "SSRF là kẻ tấn công mượn server gọi vào địa chỉ nội bộ. Tìm mọi lệnh gọi HTTP trong backend chỉ ra một file test chạy tay, nên EShop không có SSRF. Không có cảnh báo chưa chắc là không có lỗi, phải kiểm bằng tay mới phân biệt được."

Trễ giờ: Ở slide 91 nói "Nhóm còn kiểm A10, A09 và SSRF, các bước và kết quả nằm trong slide và báo cáo", rồi bấm mũi tên qua nhanh slide 92, 93, 94 tới slide 96.

### 5.6 Tổng kết (22:45 đến 23:30, Ngọc)

**22:45 đến 23:03** Slide 96 "Không công cụ nào là hoàn hảo".

> "Bảng này cho biết gặp loại lỗi nào thì nên dùng công cụ nào. Với A05 và lỗi lộ thông báo SQL ở A10, Semgrep tìm được nếu mình tự viết rule. Với A01, ZAP tìm được nếu mình ghi sẵn kết quả đúng. Với A06 và A09, Semgrep và ZAP đều không thấy, nên phải đọc code và dùng AI."

**23:03 đến 23:30** Slide 97 "Năm thói quen nhóm giữ cho mọi công cụ".

> "Dù dùng công cụ nào, nhóm cũng đọc yêu cầu trước để biết thế nào là đúng, rồi dùng ít nhất hai cách kiểm khác nhau. Có bằng chứng thì nhóm mới báo lỗi. Sửa xong thì chạy lại đúng bài kiểm cũ, và ghi lại lệnh, kết quả để người khác làm lại được."

### 5.7 Activity: Kahoot (23:30 đến 28:30, Ngọc điều phối)

Slide 99 "Đến lượt bạn: Quiz về kiểm thử bảo mật", rồi chuyển sang tab Kahoot. Chơi cá nhân, 8 câu, mỗi câu 20 giây.

**23:30 đến 24:15** Slide 99, rồi bắt đầu ván để hiện mã PIN và mã QR.

> "Bây giờ mời các bạn chơi Kahoot. Các bạn quét mã QR, hoặc vào kahoot.it và nhập mã PIN trên màn hình, rồi nhập tên của mình. Có 8 câu hỏi, mỗi câu 20 giây, mỗi người tự chơi, trả lời đúng và nhanh thì được nhiều điểm."
>
> "Ba câu cuối yêu cầu gắn nhãn cho một cảnh báo. REAL nghĩa là lỗi thật. FALSE POSITIVE nghĩa là công cụ báo nhầm. NEED MORE INFO nghĩa là chưa đủ thông tin để kết luận. Các bạn nhớ xem kỹ ảnh trước khi chọn."

An, Hương đi xem các bạn có vào được phòng không. Tới 24:15 thì bắt đầu, không chờ thêm.

**24:15 đến 28:10** Tám câu. Sau mỗi câu nói một câu giải thích rồi bấm sang câu sau:

| Câu | Nội dung | Đáp án | Lời giải thích |
| --- | --- | --- | --- |
| 1 | Hướng nào đọc mã nguồn mà không cần chạy app | SAST | "SAST đọc mã nguồn. DAST thì phải gửi request tới app đang chạy." |
| 2 | Đơn 1 đồng thuộc mục OWASP nào | A06 Insecure Design | "Code chạy đúng như được viết, nhưng thiết kế thiếu quy định là server phải tự tính tổng tiền." |
| 3 | Ruleset OWASP không báo SQL injection | Ruleset có thể thiếu rule cho mẫu lỗi đó | "Bộ rule có thể thiếu, nên không báo gì chưa chắc là không có lỗi." |
| 4 | AI kết luận không cần đăng nhập vẫn áp được mã | Gửi request thật không kèm token để kiểm | "AI có thể sai, nên phải gửi request thật để kiểm." |
| 5 | ZAP: Mong 403, nhận 200 | Server cho user thường xem dữ liệu của admin | "Đáng lẽ server phải từ chối, nhưng lại trả dữ liệu của admin. Đây là lỗi phân quyền." |
| 6 | Cảnh báo CSRF, chỉ có ảnh cảnh báo | NEED MORE INFO | "Ảnh chưa cho biết app gửi token bằng cookie hay header, nên chưa kết luận được." |
| 7 | Vẫn cảnh báo CSRF đó, có thêm bằng chứng | FALSE POSITIVE | "CSRF chỉ xảy ra khi trình duyệt tự gửi cookie. EShop gửi token qua header, nên đây là báo nhầm." |
| 8 | Khóa viết cứng trong file test | REAL | "Khóa này nằm trong file test nhưng giống hệt khóa server đang dùng, nên là lỗi thật." |

**28:10 đến 28:30** Màn hình xếp hạng cuối.

> "Chúc mừng các bạn đứng đầu. Khi công cụ báo lỗi, các bạn nhớ tìm bằng chứng rồi mới kết luận."

Thời gian: 8 câu hết tối đa 160 giây suy nghĩ, còn khoảng 75 giây cho mọi lần công bố đáp án, tức khoảng 9 giây mỗi câu. Tới 26:40 mà chưa bắt đầu câu 5 thì bỏ câu 5 (bấm bỏ qua). Không bỏ câu 6, 7, 8 vì đó là ba câu gắn nhãn.

Dự phòng: Kahoot lỗi hoặc mất mạng thì phát bản in worksheet, làm P1 và P2, người điều phối công bố đáp án theo `activity/Activity_Answer_Key.md` mục 0.

### 5.8 Q&A (28:30 đến 30:00, cả nhóm)

Slide 105 "Hỏi đáp".

> "Phần trình bày của nhóm đến đây là hết. Nhóm xin nhận câu hỏi của mọi người."

Câu hỏi có thể gặp (gợi ý trả lời ngắn, người phụ trách tool trả lời; số trong ngoặc là slide mở kèm):

- "Nhóm lập tiêu chí trước hay chọn công cụ trước?" (25, 48, 74): Nhóm chọn Semgrep, ZAP và AI từ proposal 2/10. Bảng tiêu chí rút ra sau, từ OWASP và phần tóm tắt các bài báo (đọc 24/11), để giải thích vì sao lựa chọn đó hợp với EShop.
- "Nhóm đã chạy các công cụ khác trong bảng chưa?" (26, 49): Chưa, chỉ chạy Semgrep, ZAP và AI. Nhận xét về các công cụ kia lấy từ tài liệu, README hoặc phần tóm tắt bài báo.
- "Vì sao ruleset OWASP bỏ sót SQL injection?" (32, An): Semgrep chỉ báo những kiểu code đã có rule. Nhóm chạy 13 bộ rule công khai thì chỉ `p/expressjs` bắt được dòng 144, nên nhóm tự viết rule.
- "Làm sao biết bắt đầu tìm từ đâu trên một app khác?" (19, 20, 54, 55, 75): Với Injection, nhóm liệt kê mọi chỗ dữ liệu đi vào câu lệnh; trên EShop có 40 chỗ, lọc còn 6 chỗ cần xem kỹ. Với phân quyền, nhóm liệt kê các API; có 31 API, lọc còn 17. Với nghiệp vụ, nhóm đọc 24 yêu cầu, chọn các yêu cầu có quy tắc về tiền, số lượt, trạng thái.
- "ZAP có cần biết mật khẩu, tài khoản không?" (58, Hương): Có. Script đăng nhập bằng tài khoản mẫu của EShop để lấy token, rồi gửi cùng một request bằng nhiều danh tính khác nhau. Làm tay thì lấy token bằng lệnh curl ở slide 58 rồi dán vào plan.
- "AI có thay được Semgrep, ZAP không?" (76, Ngọc): Không. AI chỉ biết những gì mình gửi cho nó, và mọi kết luận của nó vẫn phải kiểm bằng request thật.
- "Skill khác prompt ở chỗ nào?" (77, Ngọc): Skill là prompt đã thử, đóng thành file hướng dẫn cố định, gọi bằng một lệnh, nên ai gọi cũng ra cùng các bước. Skill chỉ được đọc file; người chạy ca kiểm và áp bản sửa.
- "Đơn 1 đồng là do AI tìm ra trước hay nhóm biết trước?" (73, 83, Ngọc): Lỗi này có trong danh sách nhóm lập đầu tháng 10, khi đọc code cùng AI, nên không tách được là người hay AI thấy trước. Nhóm xác nhận bằng request thật ngày 23/10. Skill chạy trên thư mục thử không có danh sách lỗi và vẫn tìm ra, nhưng EShop là app nhóm đã biết lỗi, nên kết quả này không chứng minh skill tự tìm ra lỗi trên một ứng dụng lạ.
- "Sao đơn 1 đồng xếp vào A06?" (72, Ngọc): Việc tính tổng tiền phải do server làm, nhưng EShop lại để cho client. Lỗi kiểu này là CWE-602, và CWE-602 thuộc A06:2025.
- "A10, A09, SSRF thì sao?" (92, 93, 94; An phần A10, Ngọc phần A09 và SSRF): Với A10, EShop có 15 chỗ gửi lỗi SQL về cho người dùng. Với A09, backend chỉ ghi một dòng log lúc khởi động. Với SSRF, nhóm không tìm thấy lỗi nào.
- "Nhóm đã chạy lại bài báo nào chưa?" (101 đến 103): Chưa, kế hoạch làm sau buổi trình bày.

## 6. Nếu trễ giờ thì cắt theo thứ tự

1. A10, A09, SSRF: Chỉ nói một câu ở slide 91 rồi qua slide 96 (mục 5.5).
2. Phần AI: DEMO 1 không chạy live, mở kết quả phân loại đã lưu.
3. Phần AI: Bỏ DEMO 6, nói "Nhóm đã áp bản sửa vào bản sao và chạy lại, cả sáu ca đạt" (slide 88).
4. Slide 26, 49 (chọn công cụ): Chỉ nói câu về công cụ được chọn.
5. Phần ZAP: Không chạy lại sau bản sửa, nói kết quả bằng slide 68.
6. Phần Semgrep: Không mở file rule, chỉ nói "nhóm tự viết rule cho đúng mẫu này".
7. Lý thuyết: Slide 11, 13 chỉ nói câu cuối.
8. Slide 43, 70, 90 (best practice): Mỗi slide nói hai ý đầu.
9. Activity: Bỏ câu 1, rồi câu 5 của Kahoot. Giữ đủ ba câu gắn nhãn 6, 7, 8.

Không cắt: Phần giải thích màn hình tool; câu nói phân loại cảnh báo là bổ trợ cho Semgrep và ZAP; DEMO 4 (bước người kiểm lại AI); ít nhất 1 tính năng truyền thống + 1 tính năng AI chạy live; phần tổng kết (tiêu chí 8 của phiếu đánh giá).

## 7. Còn chờ chốt

- Deck đổi thứ tự hoặc thêm bớt slide thì sửa lại số slide trong file này.
- ⏳ Kahoot: Kiểm số người chơi tối đa của tài khoản; chơi thử và bấm giờ cả 8 câu. Lố 5 phút thì bỏ câu 1 trước.
- ⏳ An: Chương Injection mới có thêm slide chính 17, 24, 27, 28, 29 mà mục 5.2 chưa có lời; mục 5.2 vẫn theo lời cũ (đã đổi số slide). An bổ sung lời hoặc bỏ bớt slide khỏi đường chính cho vừa khung 2 phút 28 giây.
- ⏳ An: Đo lại thời gian 2 lệnh quét trên máy demo, chọn chạy live hay dùng output chạy sẵn cho cửa sổ 2; sửa lời phần Semgrep nếu cần.
- ⏳ Hương: Đo thời gian `run_a01.sh` (2 lần) và bước khởi động lại backend. Lần đầu phải xong trong khoảng 75 giây (từ slide 48 tới khi xem output), lần sau trong khoảng 15 giây (slide 67); không kịp thì dùng output đã lưu cho lần sau. Lệnh ZAP mới chạy trên Linux; demo trên Windows thì thử trước theo ghi chú Git Bash ở User_Guide §2.3.
- ⏳ Ngọc: Chạy thử 4 skill bằng mạng của phòng học, đo thời gian từng skill.
- ⏳ Video dự phòng: Ghi tên video và timestamp cho từng phần (link playlist ở slide 98).
- ⏳ Máy chiếu: Mỗi người một máy hay dùng chung một máy.
- ⏳ Bấm giờ thật ở buổi demo nội bộ, chấm bằng phiếu của lớp (8 tiêu chí + điểm 1 đến 10).
