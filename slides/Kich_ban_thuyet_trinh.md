# Kịch bản thuyết trình (buổi T4 2/12/2026)

Bản 29/11/2026, theo deck chính thức 99 slide `slides/Seminar_Slides_backup_vi.html` (commit `f1dbb5f`). Bản 24/11 soạn theo deck 84 slide `slides/Seminar_Slides_final_vi.html`, nay không dùng để trình bày. Số slide trong file này là số ở góc phải dưới của deck chính thức. An, Hương sửa lời và lệnh phần của mình; chốt sau buổi trình bày thử với GVTH (`admin/Roadmap_W06-W12.md` mục 1).

- Lời nói bằng tiếng Việt, thuật ngữ của tool (finding, rule, checkpoint, triage) giữ tiếng Anh nhưng giải thích ngay lần đầu nói.
- Mỗi lỗ hổng đi theo cùng một mạch với deck: Công cụ cần đặc điểm gì, chọn công cụ nào, demo trên máy, kết quả, best practice.
- Phần demo lấy màn hình tool làm chính: Chỉ vào từng phần đang hiện trên màn hình và nói nó là gì, tool đang làm gì, để làm gì. Người chưa dùng tool nào cũng phải theo được.
- Lời nói là gợi ý để nói tự nhiên, không cần đọc thuộc. Mốc giờ là đề xuất, chỉnh sau khi bấm giờ thật.

## 1. Khung thời gian

- Topic T09 có 40 phút: 10 phút lý thuyết chung (nhóm T09 kia), sau đó mỗi nhóm 15 phút. **15 phút của Group05 gồm demo, activity và Q&A**, lố tối đa 3 đến 5 phút (`admin/Yeu_cau_mon_hoc.md` mục 7).
- Chia: Mở đầu: 1 phút 21 giây | Lỗ hổng 1: 2 phút 28 giây | Lỗ hổng 2: 2 phút 32 giây | Lỗ hổng 3: 2 phút 24 giây | Tổng kết: 45 giây | Activity: 5 phút | Q&A: 30 giây. Tổng kết đặt trước activity. Mốc giờ tính theo tốc độ nói 210 tiếng một phút cộng thời gian thao tác, chưa bấm giờ thật.
- Live demo trên terminal và IDE thật, không phát video thay cho live. Mỗi phần demo có output đã lưu và video làm dự phòng nếu mất mạng hoặc lệnh lỗi.
- Rule of pairing: Buổi demo có ít nhất 1 tính năng tool truyền thống + 1 tính năng AI.

### Cách chiếu deck

- Mở `slides/Seminar_Slides_backup_vi.html` bằng Chrome, giữ nguyên thư mục `slides/` (deck cần `fonts/`, `img_html/`, `deck/img/`).
- Nhấn `F` để toàn màn hình, nhấn `M` để chỉ chiếu slide chính. Mũi tên phải đi lần lượt qua 31 slide: 1 đến 14, 19, 20, 28, 32, 36, 41, 42, 51, 61, 64, 68, 69, 77, 79, 84, 90, 91, 93, 99.
- Slide 2 đến 14 là phần lý thuyết chung, đang nằm trên đường chính nhưng khung 15 phút ở mục 1 chưa có lời cho phần này (xem mục 7).
- Slide 28 và 51 ghi các bước của demo. Nội dung này làm trên máy thật, nên chỉ bấm lướt qua khi quay lại deck; lệnh lỗi thì chiếu chúng làm dự phòng.
- Không nhấn `N` khi đang chiếu: Ghi chú người nói sẽ hiện lên màn hình.
- Mở một slide ngoài đường chính (lúc Q&A): Thêm `#số` vào cuối địa chỉ, ví dụ `#86`, rồi nhấn F5. Trở lại đường chính thì nhấn `M`.
- Không mở được HTML thì dùng `slides/Seminar_Slides_backup_vi.pptx` hoặc `slides/Seminar_Slides_backup_vi.pdf`, cùng số slide. Hai bản này không có phím `M`: Gõ số slide rồi Enter (PowerPoint) hoặc nhảy trang (PDF).

## 2. Phân vai

| Vai | Người | Ghi chú |
| --- | --- | --- |
| Mở đầu, Lỗ hổng 3 (AI), tổng kết | Ngọc | |
| Lỗ hổng 1 (Semgrep) | An | Bấm giờ khi không trình bày |
| Lỗ hổng 2 (ZAP) | Hương | Bấm giờ khi không trình bày |
| Điều phối activity | Ngọc | An, Hương đi hỗ trợ các bạn |
| Q&A | Cả nhóm | Câu hỏi về tool nào thì người phụ trách tool đó trả lời |

Mỗi người phải tự demo được cả phần của mình mà không cần người khác (Briefing S3).

## 3. Dàn ý

| Thời gian | Phần | Người | Slide chiếu | Màn hình demo | Dự phòng |
| --- | --- | --- | --- | --- | --- |
| 0:00 đến 1:21 | Mở đầu | Ngọc | 1, 7 (slide 3 cũ chưa có bản thay, xem mục 7) | | |
| 1:21 đến 3:49 | Lỗ hổng 1: Injection | An | 19, 20, rồi 32, 36 | Terminal có output ruleset OWASP và custom rule; VS Code `server.js:144` và file rule | Output đã lưu; slide 26, 28, 29 |
| 3:49 đến 6:21 | Lỗ hổng 2: Broken Access Control | Hương | 41, 42, rồi 51, 61, 64 | Report baseline trên trình duyệt; VS Code file plan và file CSV; terminal chạy plan trước và sau bản sửa | Output đã lưu `scripts/zap/out/before/`, `after/`; slide 45, 52, 54, 60, 62 |
| 6:21 đến 8:45 | Lỗ hổng 3: Insecure Design | Ngọc | 68, 69, rồi 77, 79, 84 | Claude Code: Prompt D trên luật coupon FR-09 và câu trả lời; PowerShell 2 request | Câu trả lời đã lưu `scripts/ai_triage/promptD_fr09_claude_output.md`; slide 76, 77, 80 |
| 8:45 đến 9:30 | Tổng kết | Ngọc | 90, 91 | | |
| 9:30 đến 14:30 | Activity (Kahoot) | Ngọc điều phối | 93 | Kahoot ở màn hình người tổ chức | Bản in worksheet |
| 14:30 đến 15:00 | Q&A | Cả nhóm | 99 | | Phần lố dồn vào đây |

Không chiếu, để GV và lớp tự đọc, mở ra khi có câu hỏi:

- Lý thuyết chung và kiến thức nền: Slide 2 đến 15 (slide 2 đến 14 nằm trên đường chính, xem mục 7).
- Loại lỗ hổng, dấu hiệu, cách tiếp cận của từng lỗi: Slide 16 đến 18 và 21 đến 24; 37 đến 40 và 43 đến 50; 65 đến 67 và 70 đến 73.
- Cài đặt, các demo còn lại, cách sửa, giới hạn của từng công cụ.
- A10, A09, SSRF: Slide 85 đến 88. Trên lớp chỉ nói ngắn ở slide 7 và 90.
- Video demo: Slide 92. Tài liệu tham khảo: Slide 94 đến 98.

## 4. Chuẩn bị trước buổi

Làm xong trước khi Group05 lên (buổi trình bày thật: T3 1/12 kiểm thiết bị theo Roadmap).

- [ ] Máy chiếu và máy demo: ⏳ Chốt mỗi người demo trên máy mình (đổi dây HDMI giữa các phần) hay dùng chung một máy. Đổi máy thì mỗi máy đều mở sẵn deck ở slide đầu phần mình (`#19`, `#41`, `#68`) và đã nhấn `M`.
- [ ] Deck: Đã thử `F`, `M` và cả 31 slide trên máy chiếu thật.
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
- [ ] Ngọc: Claude Code đã đăng nhập, phiên mới, dán sẵn prompt nhưng chưa gửi; VS Code mở sẵn `scripts/ai_triage/promptD_fr09_coupon_filled.txt`; PowerShell mở sẵn.
- [ ] Activity: Bộ 8 câu đã nhập vào Kahoot, có đủ ảnh, đã chơi thử; tài khoản cho đủ số người của lớp; một tab trình duyệt đã đăng nhập Kahoot, mở sẵn bộ câu hỏi (chưa bắt đầu ván); có bản in worksheet.
- [ ] Dự phòng: Mở sẵn trong tab các file output đã lưu (bảng ở mục 3) và video offline.

## 5. Lời nói và thao tác từng phần

### 5.1 Mở đầu (0:00 đến 1:21, Ngọc)

**0:00 đến 0:10** Slide 1 "Security Testing".

> "Xin chào mọi người. Nhóm 05 sẽ trình bày cách kiểm thử bảo mật bằng ba công cụ là Semgrep, OWASP ZAP và AI, trên ứng dụng bán hàng EShop."

**0:10 đến 0:51** Slide 7 "OWASP Top 10:2025: Nhóm phụ trách năm mục".

> "OWASP Top 10 là danh sách 10 nhóm rủi ro bảo mật của ứng dụng web. Các ô màu đậm là năm mục nhóm mình phụ trách."
>
> "A01 là lỗi phân quyền: Người dùng làm được những việc họ không được phép làm."
>
> "A05 là Injection: Nội dung người dùng nhập vào bị chạy như một phần của câu lệnh."
>
> "A06 là lỗi thiết kế: Ứng dụng cho phép làm những việc mà quy định nghiệp vụ cấm."
>
> "A09 là thiếu ghi log và cảnh báo: Ứng dụng không ghi lại sự kiện bảo mật, nên bị tấn công mà không ai biết."
>
> "A10 là xử lý lỗi sai, ví dụ để lộ thông báo lỗi của database cho người dùng."
>
> "Nhóm còn kiểm thêm SSRF, hiện thuộc A01. Với lỗi này, kẻ tấn công lợi dụng server để gọi vào mạng nội bộ. Nhóm không tìm thấy SSRF trên EShop."

**0:51 đến 1:21** Slide 3 cũ "Ba lỗi thật trên EShop, ba cách tìm khác nhau" (không có trong deck chính thức, xem mục 7).

> "Hôm nay nhóm giới thiệu ba lỗi thật trên EShop. Lỗi thứ nhất là ô tìm kiếm làm lộ mật khẩu. Lỗi này thấy được ngay trên một dòng code, nên nhóm dùng Semgrep để đọc mã nguồn."
>
> "Lỗi thứ hai là người mua xem được dữ liệu của admin. Muốn thấy lỗi này phải xem server trả lời từng người dùng thế nào, nên nhóm dùng ZAP để gọi vào app đang chạy."
>
> "Lỗi thứ ba là đặt được đơn hàng giá 1 đồng. Muốn thấy lỗi này phải so code với yêu cầu, nên nhóm dùng AI để đọc cả hai."

### 5.2 Lỗ hổng 1: Injection, công cụ Semgrep (1:21 đến 3:49, An)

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

Thời gian đã đo, chạy hai lệnh cùng lúc: Khoảng 30 giây mỗi lệnh (24/11, máy Ngọc). Số đo cũ là 2,5 đến 3 phút mỗi lệnh. Máy demo chạy dưới 60 giây thì gõ Enter lại ở cửa sổ 2 ngay khi bắt đầu slide 19 để lớp thấy lệnh chạy thật; lâu hơn thì dùng output chạy sẵn.

**1:21 đến 1:43** Slide 19 "Công cụ tìm Injection cần có đặc điểm gì?".

> "Lỗi đầu tiên là Injection. Nhóm đọc tài liệu OWASP và các bài báo để rút ra năm tiêu chí chọn công cụ. Hai tiêu chí đầu là công cụ phải đọc được mã nguồn để chỉ ra dòng cần xem, và phải soát được mọi chỗ gọi database. Lý do là khi dùng app bình thường thì khó thấy lỗi này, còn đọc code thì nhìn một dòng là nhận ra."

**1:43 đến 1:55** Slide 20 "Chọn công cụ tìm Injection cho EShop".

> "Trong sáu công cụ ở đây, nhóm dùng Semgrep vì nó đạt tiêu chí 1, 2, 5 và chạy được ngay trên máy mình. Một số công cụ khác không hợp với EShop, ví dụ Splendor chỉ dùng cho PHP."

**1:55 đến 2:20** Cửa sổ 1. Chỉ vào dòng lệnh, rồi khung "Scan Summary", rồi phần finding.

> "Semgrep tìm lỗi bằng các rule. Mỗi rule mô tả một kiểu viết code nguy hiểm. Đoạn code nào giống mô tả đó thì Semgrep báo, và mỗi lần báo gọi là một finding."
>
> "Lệnh này chạy bộ rule OWASP có sẵn. Kết quả là 3 finding, và cả ba đều nói về cùng một khóa ký token bị viết thẳng trong code. Semgrep đã đọc 50 file nhưng không báo lỗi Injection nào."

**2:20 đến 2:50** VS Code, `eshop-sut/backend/server.js` dòng 142 và 144, rồi tab `scripts/semgrep_eshop_rules.yaml`.

> "Thật ra có lỗi Injection ở đây. Dòng 142 lấy nội dung người dùng gõ vào ô tìm kiếm, rồi dòng 144 ghép thẳng nội dung đó vào câu SQL. Nhóm biết lỗi này từ lúc đọc code cùng AI. Nhóm thử 13 bộ rule công khai thì chỉ một bộ bắt được, nên nhóm tự viết rule, có Claude hỗ trợ."
>
> "Đây là file rule. Dòng `pattern-regex` mô tả kiểu code cần tìm, là câu SQL có biến được chèn thẳng vào bên trong."

**2:50 đến 3:15** Cửa sổ 2. Chỉ vào từng phần của finding SQL injection (dòng 144), rồi khung "Scan Summary".

> "Đây là kết quả khi chạy rule của nhóm. Trên cùng là tên file và tên rule. Tiếp theo là phần giải thích lỗi và cách sửa. Cuối cùng là dòng 144, đúng dòng code bị lỗi."
>
> "Tất cả có 20 finding: 1 chỗ bị SQL injection, 4 chỗ in thẳng HTML nên có thể bị chèn script, và 15 chỗ gửi lỗi SQL về cho người dùng, thuộc mục A10."

**3:15 đến 3:34** Slide 32 "Một dấu nháy biến ô tìm kiếm thành cửa vào database" (bấm lướt qua slide 28).

> "Semgrep chỉ cho biết chỗ nghi ngờ, nên nhóm gửi request thật để kiểm. Gõ iPhone thì ra đúng 1 sản phẩm. Gõ một dấu nháy kèm điều kiện luôn đúng thì ra cả 5 sản phẩm. Ghép thêm bảng người dùng vào câu SQL thì lấy được email, mật khẩu và vai trò của họ."

**3:34 đến 3:49** Slide 36 "Nhóm rút ra gì khi dùng Semgrep".

> "Từ đó nhóm rút ra mấy điều chính. Semgrep không báo gì không có nghĩa là app an toàn, vì bộ rule có thể thiếu. Nên tự viết rule cho lỗi của dự án mình và test rule đó. Và phải thử khai thác thật rồi mới kết luận."

Dự phòng: Lệnh nào lỗi hoặc chưa chạy xong thì mở output đã lưu trong VS Code: `admin/weekly/W08/23120017/semgrep_rerun_13-11.txt` (ruleset OWASP), `admin/weekly/W08/23120017/semgrep_custom_rules_13-11.txt` (custom rule), và giải thích y như trên. Không mở được file thì chiếu slide 26, 28, 29.

### 5.3 Lỗ hổng 2: Broken Access Control, công cụ ZAP (3:49 đến 6:21, Hương)

Demo trên lớp dùng script của nhóm (`run_a01.sh`) cho vừa giờ. Slide 50 đến 60 hướng dẫn làm từng bước không cần script (Record & Playback, plan có checkpoint, Fuzzer, rule) để lớp tự làm lại sau; trên lớp không chiếu, chỉ mở khi có câu hỏi.

**Trước khi nói slide 41:** Nhấn Enter ở Git Bash (thư mục gốc repo, backend đang chạy) để ZAP chạy trong lúc nói hai slide đầu:

```bash
scripts/zap/run_a01.sh eshop-sut /tmp/zap_before
```

Kết quả phải thấy: Các dòng `Expected : 403 Received : 200`, `Expected : 401 Received : 200`, `Expected : 404 Received : 200`, `Expected : 400 Received : 200`; cuối cùng `data-driven BOLA: 10 rows, 4 checkpoint mismatches` và `role = admin`.

**3:49 đến 4:08** Slide 41 "Tiêu chí chọn công cụ".

> "Lỗi thứ hai là lỗi phân quyền: Người dùng làm được việc không đúng quyền của mình, vì server không kiểm tra người gửi request có được phép hay không. Đọc từng dòng code thì không thấy gì lạ, và server vẫn trả lời bình thường. Vì vậy công cụ phải gửi lại được cùng một request bằng nhiều tài khoản khác nhau, và phải biết ai được làm gì."

**4:08 đến 4:19** Slide 42 "Chọn công cụ cho EShop".

> "Nhóm dùng ZAP vì nó đạt bốn trong năm tiêu chí và chạy lại được nhiều lần. Một số công cụ khác không hợp với EShop, ví dụ RestTestGen cần file OpenAPI mà EShop không có."

**4:19 đến 4:40** Trình duyệt, tab `zap_baseline_api.html` (file đã lưu từ lần quét trước, không chạy lại trên lớp). Chỉ bảng Summary of Alerts và bảng Alerts.

> "Đây là kết quả quét baseline, kiểu quét tự động của ZAP. ZAP tự tìm các địa chỉ của app rồi xem server trả về gì, không gửi dữ liệu tấn công. Các cảnh báo ở đây đều về header. EShop có 5 lỗi phân quyền nhưng ZAP không báo lỗi nào, vì nó không biết ai được dùng chức năng nào."

**4:40 đến 5:06** VS Code, tab `scripts/zap/a01_access_control.yaml`, request STT1; rồi tab `a01_bola_orders.csv`.

> "Vì vậy nhóm phải ghi sẵn kết quả mong đợi để ZAP so sánh. Request này dùng tài khoản thường để xem danh sách user của admin. Dòng `responseCode: 403` nghĩa là server phải từ chối. Nếu server trả mã khác thì ZAP báo. Cách này gọi là checkpoint."
>
> "File CSV này ghi mười mã đơn hàng và kết quả mong đợi của từng đơn. ZAP gửi cùng một request cho từng dòng, cách này gọi là data-driven. Không có script thì làm bằng Fuzzer của ZAP, các bước ở slide 53."

**5:06 đến 5:28** Git Bash, output lần chạy đầu. Chỉ một dòng `Difference` của `/api/admin/users`, rồi các dòng cuối.

> "Đây là kết quả của lệnh mình vừa chạy. Dòng `Difference` cho biết mã mong đợi là 403 nhưng server trả về 200, nghĩa là tài khoản thường xem được danh sách user."
>
> "Với các đơn hàng, tài khoản thường xem được 4 đơn của admin. Dòng `role = admin` nghĩa là tài khoản thường đã tự đổi vai trò của mình thành admin."

**5:28 đến 5:45** Áp bản sửa, khởi động lại backend, chạy lại đúng lệnh, rồi chuyển sang deck, bấm lướt qua slide 51 tới slide 61 trong lúc chờ:

```bash
git -C eshop-sut apply ../scripts/zap/fix_a01.patch
# Terminal backend: Ctrl+C rồi chạy lại  node server.js
scripts/zap/run_a01.sh eshop-sut /tmp/zap_after
```

> "Bây giờ mình áp bản sửa vào EShop, khởi động lại backend, rồi chạy lại đúng lệnh lúc nãy."

**5:45 đến 5:59** Slide 61 "Kết quả chạy ZAP trên EShop" (bấm lướt qua slide 51).

> "Trong lúc chờ, đây là 5 lỗi vừa thấy, thuộc cả 3 dạng: Dùng được chức năng của admin, đọc được đơn hàng của người khác, và sửa hoặc xem được trường không được phép. Bốn lỗi đầu ZAP thấy nhờ checkpoint. Lỗi thứ năm, response trả cả mật khẩu, do rule nhóm tự viết báo."

**5:59 đến 6:07** Git Bash, output lần chạy sau.

Kết quả phải thấy: `Automation plan succeeded!`, `data-driven BOLA: 10 rows, 0 checkpoint mismatches`, `role = user`.

> "Sau khi sửa, ZAP báo `succeeded`, không còn chỗ nào sai, và vai trò vẫn là user."

**6:07 đến 6:21** Slide 64 "Best practices khi dùng ZAP".

> "Nhóm rút ra mấy điều chính. Baseline không báo lỗi không có nghĩa là app an toàn. Phải kiểm cùng một request bằng nhiều tài khoản khác nhau. Và sau khi gọi API, nên đọc lại dữ liệu xem server có lưu thay đổi hay không."

Sau buổi (không làm trên lớp): Trả EShop về bản còn lỗi bằng `git -C eshop-sut apply -R ../scripts/zap/fix_a01.patch` rồi khởi động lại backend.

Dự phòng: Mọi request đều ra 403 (token không được thay vào header) hoặc lệnh lỗi thì dừng, mở output đã lưu trong VS Code: `scripts/zap/out/before/zap_a01_run.txt`, `scripts/zap/out/after/zap_a01_run.txt`, và giải thích y như trên. Không mở được thì chiếu slide 52, 54, 62. Lần chạy sau chưa xong khi hết slide 61 thì mở output đã lưu `after/`.

### 5.4 Lỗ hổng 3: Insecure Design, công cụ AI (6:21 đến 8:45, Ngọc)

**Trước khi nói slide 68:** Nhấn Enter ở Claude Code (phiên mới, đã dán sẵn toàn bộ `scripts/ai_triage/promptD_fr09_coupon_filled.txt`) để AI trả lời trong lúc nói hai slide đầu. Lần chạy 23/10 mất khoảng 40 giây.

**6:21 đến 6:35** Slide 68 "Công cụ tìm lỗi nghiệp vụ cần có đặc điểm gì?".

> "Lỗi thứ ba là lỗi nghiệp vụ, tức là ứng dụng làm sai quy định của chính nó. Nếu chỉ đọc code thì không thấy sai, phải so với yêu cầu mới thấy. Vì vậy công cụ phải đọc được yêu cầu và so được với code."

**6:35 đến 6:47** Slide 69 "Chọn công cụ tìm lỗi nghiệp vụ cho EShop".

> "Semgrep và ZAP baseline không báo gì ở phần thanh toán. Nhóm dùng AI, cụ thể là Claude, vì nó đọc được cả yêu cầu lẫn code. Việc gửi request thật để kiểm lại thì nhóm tự làm."

**6:47 đến 7:13** VS Code, `scripts/ai_triage/promptD_fr09_coupon_filled.txt`. Cuộn file và chỉ vào từng phần:

> "Đây là nội dung mình vừa gửi cho Claude. Phần đầu là yêu cầu về mã giảm giá, gồm 5 điều kiện và công thức tính tiền giảm. Phần sau là đoạn code xử lý mã giảm giá, có kèm số dòng."
>
> "Cuối cùng là bốn câu hỏi: Code có kiểm đủ các điều kiện không, người dùng lợi dụng được thế nào, server đang tin giá trị nào do client gửi lên, và dòng code nào chứng minh điều đó."

**7:13 đến 7:37** Claude Code, câu trả lời. Chỉ vào cột Verdict ở phần 1, lần lượt các dòng C3, Discount formula (percent), C4, C5.

> "Đây là câu trả lời. Cột Verdict cho biết code có làm đúng từng điều kiện hay không. AI chỉ ra bốn lỗi. Thứ nhất, đơn hàng bằng đúng mức tối thiểu bị từ chối. Thứ hai, công thức giảm theo phần trăm bị sai. Thứ ba, không cần đăng nhập vẫn dùng được mã. Thứ tư, lượt dùng mã chỉ được ghi lại khi client tự gửi thêm một request."

Câu trả lời mỗi lần chạy có thể khác bản đã lưu: Đọc câu trả lời thật, đối chiếu với `scripts/ai_triage/promptD_fr09_claude_output.md` mục 2 và slide 77.

**7:37 đến 8:03** PowerShell (backend đang chạy):

```powershell
$base = "http://localhost:3000"
Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" -Body '{"code":"SAVE10","total_amount":500000}'
try { Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" -Body '{"code":"SAVE10","total_amount":300000}' } catch { "HTTP " + $_.Exception.Response.StatusCode.value__; $_.ErrorDetails.Message }
```

Kết quả phải thấy: Lệnh đầu in `success : True`, `discount_amount : -4500000`, `final_amount : 5000000`. Lệnh sau in `HTTP 400` và một dòng JSON có `error`. Hai request ra cùng kết quả dù đã áp `fix_a01.patch` hay chưa (thử ngày 24/11/2026), nên dùng chung máy với phần ZAP không phải gỡ bản sửa.

> "AI có thể sai, nên mình gửi request thật để kiểm. Mình dùng mã SAVE10 cho đơn 500 nghìn và không đăng nhập. Server vẫn báo thành công, vậy lỗi không cần đăng nhập là có thật. Số tiền giảm là âm 4 triệu rưỡi, nên khách phải trả 5 triệu, vậy công thức bị sai thật. Với đơn đúng 300 nghìn, server từ chối dù yêu cầu cho phép."

**8:03 đến 8:16** Slide 77 "AI chỉ ra bốn chỗ code lệch yêu cầu". Chỉ câu cuối slide.

> "Semgrep và ZAP baseline không báo lỗi nào trong bốn lỗi này. Tuy vậy, lần này AI chưa tìm ra lỗi đơn hàng 1 đồng, vì nhóm chưa gửi đoạn code thanh toán. Khi nhóm gửi thêm thì AI tìm ra."

**8:16 đến 8:29** Slide 79 "Người mua tự quyết định số tiền phải trả".

> "Đây là request thật của lỗi đó. Nhóm tự đặt tổng tiền là 1, server báo thành công và lưu đơn với tổng tiền 1 đồng. Để sửa, server phải tự tính tổng tiền, không dùng số do client gửi lên."

**8:29 đến 8:45** Slide 84 "Nhóm rút ra gì khi dùng AI".

> "Khi dùng AI, nhóm rút ra mấy điều chính. Phải gửi đủ cả yêu cầu và đoạn code liên quan. Nên cho phép AI trả lời là chưa đủ thông tin. Kết luận của AI phải được kiểm lại bằng request thật. Và không gửi mật khẩu hay token cho AI."

Dự phòng: Mất mạng hoặc Claude chậm thì mở câu trả lời đã lưu `scripts/ai_triage/promptD_fr09_claude_output.md` mục 2 và giải thích y như trên. Backend lỗi thì chiếu slide 80.

### 5.5 Tổng kết (8:45 đến 9:30, Ngọc)

**8:45 đến 9:03** Slide 90 "Không công cụ nào là hoàn hảo".

> "Bảng này cho biết gặp loại lỗi nào thì nên dùng công cụ nào. Với A05 và lỗi lộ thông báo SQL ở A10, Semgrep tìm được nếu mình tự viết rule. Với A01, ZAP tìm được nếu mình ghi sẵn kết quả đúng. Với A06 và A09, Semgrep và ZAP đều không thấy, nên phải đọc code và dùng AI."

**9:03 đến 9:30** Slide 91 "Năm thói quen nhóm giữ cho mọi công cụ".

> "Dù dùng công cụ nào, nhóm cũng đọc yêu cầu trước để biết thế nào là đúng, rồi dùng ít nhất hai cách kiểm khác nhau. Có bằng chứng thì nhóm mới báo lỗi. Sửa xong thì chạy lại đúng bài kiểm cũ, và ghi lại lệnh, kết quả để người khác làm lại được."

### 5.6 Activity: Kahoot (9:30 đến 14:30, Ngọc điều phối)

Slide 93 "Đến lượt bạn: Quiz về kiểm thử bảo mật", rồi chuyển sang tab Kahoot. Chơi cá nhân, 8 câu, mỗi câu 20 giây.

**9:30 đến 10:15** Slide 93, rồi bắt đầu ván để hiện mã PIN và mã QR.

> "Bây giờ mời các bạn chơi Kahoot. Các bạn quét mã QR, hoặc vào kahoot.it và nhập mã PIN trên màn hình, rồi nhập tên của mình. Có 8 câu hỏi, mỗi câu 20 giây, mỗi người tự chơi, trả lời đúng và nhanh thì được nhiều điểm."
>
> "Ba câu cuối yêu cầu gắn nhãn cho một cảnh báo. REAL nghĩa là lỗi thật. FALSE POSITIVE nghĩa là công cụ báo nhầm. NEED MORE INFO nghĩa là chưa đủ thông tin để kết luận. Các bạn nhớ xem kỹ ảnh trước khi chọn."

An, Hương đi xem các bạn có vào được phòng không. Tới 10:15 thì bắt đầu, không chờ thêm.

**10:15 đến 14:10** Tám câu. Sau mỗi câu nói một câu giải thích rồi bấm sang câu sau:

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

**14:10 đến 14:30** Màn hình xếp hạng cuối.

> "Chúc mừng các bạn đứng đầu. Khi công cụ báo lỗi, các bạn nhớ tìm bằng chứng rồi mới kết luận."

Thời gian: 8 câu hết tối đa 160 giây suy nghĩ, còn khoảng 75 giây cho mọi lần công bố đáp án, tức khoảng 9 giây mỗi câu. Tới 12:40 mà chưa bắt đầu câu 5 thì bỏ câu 5 (bấm bỏ qua). Không bỏ câu 6, 7, 8 vì đó là ba câu gắn nhãn.

Dự phòng: Kahoot lỗi hoặc mất mạng thì phát bản in worksheet, làm P1 và P2, người điều phối công bố đáp án theo `activity/Activity_Answer_Key.md` mục 0.

### 5.7 Q&A (14:30 đến 15:00, cả nhóm)

Slide 99 "Hỏi đáp".

> "Phần trình bày của nhóm đến đây là hết. Nhóm xin nhận câu hỏi của mọi người."

Câu hỏi có thể gặp (gợi ý trả lời ngắn, người phụ trách tool trả lời; số trong ngoặc là slide mở kèm):

- "Nhóm lập tiêu chí trước hay chọn công cụ trước?" (19, 41, 68): Nhóm chọn Semgrep, ZAP và AI từ proposal 2/10. Bảng tiêu chí rút ra sau, từ OWASP và phần tóm tắt các bài báo (đọc 24/11), để giải thích vì sao lựa chọn đó hợp với EShop.
- "Nhóm đã chạy các công cụ khác trong bảng chưa?" (20, 42, 69): Chưa, chỉ chạy Semgrep, ZAP và AI. Nhận xét về các công cụ kia lấy từ tài liệu, README hoặc phần tóm tắt bài báo.
- "Vì sao ruleset OWASP bỏ sót SQL injection?" (27, An): Semgrep chỉ báo những kiểu code đã có rule. Nhóm chạy 13 bộ rule công khai thì chỉ `p/expressjs` bắt được dòng 144, nên nhóm tự viết rule.
- "Làm sao biết bắt đầu tìm từ đâu trên một app khác?" (21, 22, 47, 48, 70, 71): Với Injection, nhóm liệt kê mọi chỗ dữ liệu đi vào câu lệnh; trên EShop có 40 chỗ, lọc còn 6 chỗ cần xem kỹ. Với phân quyền, nhóm liệt kê các API; có 31 API, lọc còn 17. Với nghiệp vụ, nhóm liệt kê các yêu cầu; có 24 yêu cầu, lọc còn 5.
- "ZAP có cần biết mật khẩu, tài khoản không?" (51, Hương): Có. Script đăng nhập bằng tài khoản mẫu của EShop để lấy token, rồi gửi cùng một request bằng nhiều danh tính khác nhau. Làm tay thì lấy token bằng lệnh curl ở slide 51 rồi dán vào plan.
- "AI có thay được Semgrep, ZAP không?" (73, Ngọc): Không. AI chỉ biết những gì mình gửi cho nó, và mọi kết luận của nó vẫn phải kiểm bằng request thật.
- "Đơn 1 đồng là do AI tìm ra trước hay nhóm biết trước?" (78, 79, Ngọc): Lỗi này có trong danh sách nhóm lập đầu tháng 10, khi đọc code cùng AI, nên không tách được là người hay AI thấy trước. Nhóm xác nhận bằng request thật ngày 23/10. Lượt Prompt D với FR-08 chạy 6/11 ở phiên mới, chỉ đưa yêu cầu và đoạn code thanh toán, để xem AI có tìm lại được không. Vì vậy kết quả này không chứng minh AI tự tìm ra lỗi trên một ứng dụng lạ.
- "Sao đơn 1 đồng xếp vào A06?" (66, Ngọc): Việc tính tổng tiền phải do server làm, nhưng EShop lại để cho client. Lỗi kiểu này là CWE-602, và CWE-602 thuộc A06:2025.
- "A10, A09, SSRF thì sao?" (86, 87, 88; An phần A10, Ngọc phần A09 và SSRF): Với A10, EShop có 15 chỗ gửi lỗi SQL về cho người dùng. Với A09, backend chỉ ghi một dòng log lúc khởi động. Với SSRF, nhóm không tìm thấy lỗi nào.
- "Nhóm đã chạy lại bài báo nào chưa?" (95 đến 97): Chưa, kế hoạch làm sau buổi trình bày.

## 6. Nếu trễ giờ thì cắt theo thứ tự

1. Slide 20, 42, 69 (chọn công cụ): Chỉ nói câu về công cụ được chọn.
2. Phần ZAP: Không chạy lại sau bản sửa, nói kết quả bằng slide 62.
3. Phần AI: Bỏ 2 request PowerShell, nói kết quả bằng slide 80.
4. Phần Semgrep: Không mở file rule, chỉ nói "nhóm tự viết rule cho đúng mẫu này".
5. Slide 36, 64, 84 (best practice): Mỗi slide nói hai ý đầu.
6. Activity: Bỏ câu 1, rồi câu 5 của Kahoot. Giữ đủ ba câu gắn nhãn 6, 7, 8.

Không cắt: Phần giải thích 6 mục OWASP ở mở đầu; phần giải thích màn hình tool; ít nhất 1 tính năng truyền thống + 1 tính năng AI chạy live; phần tổng kết (tiêu chí 8 của phiếu đánh giá).

## 7. Còn chờ chốt

- Deck đổi thứ tự hoặc thêm bớt slide thì sửa lại số slide trong file này.
- ⏳ Cả nhóm: Deck chính thức có 13 slide lý thuyết chung (slide 2 đến 14) nằm trên đường chính, nhưng khung 15 phút ở mục 1 vẫn để phần lý thuyết cho nhóm T09 kia. Chốt nhóm mình có trình bày phần này không, ai nói, bao lâu; nếu không thì bỏ slide 2 đến 6 và 8 đến 14 khỏi đường chính.
- ⏳ Ngọc: Slide 3 cũ "Ba lỗi thật trên EShop, ba cách tìm khác nhau" (mở đầu, 0:51 đến 1:21) không có trong deck chính thức. Chọn slide thay hoặc sửa lời mở đầu.
- ⏳ Kahoot: Kiểm số người chơi tối đa của tài khoản; chơi thử và bấm giờ cả 8 câu. Lố 5 phút thì bỏ câu 1 trước.
- ⏳ An: Đo lại thời gian 2 lệnh quét trên máy demo, chọn chạy live hay dùng output chạy sẵn cho cửa sổ 2; sửa lời phần Semgrep nếu cần.
- ⏳ Hương: Đo thời gian `run_a01.sh` (2 lần) và bước khởi động lại backend. Lần đầu phải xong trong khoảng 75 giây (từ slide 41 tới khi xem output), lần sau trong khoảng 15 giây (slide 61); không kịp thì dùng output đã lưu cho lần sau. Lệnh ZAP mới chạy trên Linux; demo trên Windows thì thử trước theo ghi chú Git Bash ở User_Guide §2.3.
- ⏳ Ngọc: Chạy thử Prompt D bằng mạng của phòng học, đo thời gian trả lời.
- ⏳ Video dự phòng: Ghi tên video và timestamp cho từng phần (link playlist ở slide 92).
- ⏳ Máy chiếu: Mỗi người một máy hay dùng chung một máy.
- ⏳ Bấm giờ thật ở buổi demo nội bộ, chấm bằng phiếu của lớp (8 tiêu chí + điểm 1 đến 10).
