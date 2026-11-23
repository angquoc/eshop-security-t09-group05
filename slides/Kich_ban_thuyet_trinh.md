# Kịch bản thuyết trình (buổi T4 2/12/2026)

Bản dàn ý: 6/11/2026. Bản đủ: 22/11/2026 (Ngọc soạn; phần Semgrep, ZAP soạn từ User_Guide, kịch bản video và output đã lưu của An, Hương). An, Hương sửa lời và lệnh phần của mình sau buổi demo nội bộ CN 22/11; chốt sau buổi trình bày thử với GVTH (`admin/Roadmap_W06-W12.md` mục 1, phụ lục E).

- Lời nói bằng tiếng Việt, thuật ngữ của tool (finding, rule, checkpoint, triage) giữ tiếng Anh nhưng giải thích ngay lần đầu nói.
- Phần demo lấy màn hình tool làm chính: Chỉ vào từng phần đang hiện trên màn hình và nói nó là gì, tool đang làm gì, để làm gì. Người chưa dùng tool nào cũng phải theo được. Slide chỉ dùng để chuyển ý hoặc làm dự phòng.
- Lời nói là gợi ý để nói tự nhiên, không cần đọc thuộc. Mốc giờ là đề xuất, chỉnh sau khi bấm giờ thật.

## 1. Khung thời gian

- Topic T09 có 40 phút: 10 phút lý thuyết chung (nhóm T09 kia), sau đó mỗi nhóm 15 phút. **15 phút của Group05 gồm demo, activity và Q&A**, lố tối đa 3–5 phút (`admin/Yeu_cau_mon_hoc.md` mục 7).
- Chia (Ngọc chốt 20/11): Mở đầu + demo khoảng 9 phút | Tổng kết khoảng 30 giây | Activity khoảng 5 phút | Q&A khoảng 30 giây. Tổng kết đặt trước activity: Phần trình bày xong hết rồi mới tới activity, Q&A ở cuối.
- Trong 9 phút mở đầu + demo: Mở đầu 1 phút (có giải thích 6 mục OWASP), mỗi phần demo 2 phút 40 giây.
- Live demo trên terminal và IDE thật, không phát video thay cho live. Mỗi phần demo có output đã lưu và video làm dự phòng nếu mất mạng hoặc lệnh lỗi.
- Rule of pairing: Buổi demo có ít nhất 1 tính năng tool truyền thống + 1 tính năng AI.

## 2. Phân vai

| Vai | Người | Ghi chú |
| --- | --- | --- |
| Mở đầu, demo AI, tổng kết | Ngọc | |
| Demo Semgrep | An | Bấm giờ khi không trình bày |
| Demo ZAP | Hương | Bấm giờ khi không trình bày |
| Điều phối activity | Ngọc | An, Hương đi hỗ trợ các nhóm |
| Q&A | Cả nhóm | Câu hỏi về tool nào thì người phụ trách tool đó trả lời |

Mỗi người phải tự demo được cả phần của mình mà không cần người khác (Briefing S3).

## 3. Dàn ý

| Thời gian | Phần | Người | Màn hình chính | Slide (bản VI) | Dự phòng |
| --- | --- | --- | --- | --- | --- |
| 0:00–1:00 | Mở đầu | Ngọc | | Bìa "Kiểm thử bảo mật EShop", "OWASP Top 10:2025: Nhóm phụ trách năm mục" | |
| 1:00–3:40 | Semgrep | An | Terminal có output ruleset OWASP và custom rule (chạy sẵn trước giờ lên); VS Code `server.js:144` và file rule | | Output đã lưu; slide "Ruleset OWASP chỉ báo một khóa viết cứng", "Tự viết rule: bắt được lỗi mà ruleset bỏ sót" |
| 3:40–6:20 | ZAP | Hương | Report baseline trên trình duyệt; VS Code file plan và file CSV; terminal chạy plan trước và sau bản sửa | | Output đã lưu `scripts/zap/out/before/`, `after/`; slide "PoC: Trước khi sửa, ZAP chỉ ra cả 5 lỗi", "Sau khi sửa: Cùng lệnh, không còn chỗ lệch" |
| 6:20–9:00 | AI | Ngọc | Claude Code: Prompt D trên luật coupon FR-09 và câu trả lời; PowerShell 2 request | | Câu trả lời đã lưu `scripts/ai_triage/promptD_fr09_claude_output.md`; slide "Prompt D tìm ra 4 lỗi coupon mà tool bỏ sót", "Kiểm lại AI bằng request thật trên EShop" |
| 9:00–9:30 | Tổng kết | Ngọc | | "Loại lỗi nào thì dùng cách nào để tìm", "Ba điều cần nhớ khi kiểm thử bảo mật" | |
| 9:30–14:30 | Activity | Ngọc điều phối | Trang activity, tab bảng xếp hạng | "Activity: False-Positive Triage Sprint" (link + QR) | Bản in worksheet |
| 14:30–15:00 | Q&A | Cả nhóm | | Giữ slide Activity | Phần lố dồn vào đây |

Không chiếu (để GV và lớp tự đọc, mở ra khi có câu hỏi): Phần "Kiến thức chung" (nhóm T09 kia đã trình bày), trừ slide OWASP ở mở đầu; các slide của chương Semgrep, ZAP, AI (màn hình tool thay cho slide, slide chỉ mở khi lệnh lỗi); 15 slide "Lỗ hổng trên EShop"; slide "Record & Playback, Data-driven, Checkpoints"; slide video; tài liệu tham khảo.

## 4. Chuẩn bị trước buổi

Làm xong trước khi Group05 lên (buổi trình bày thật: T3 1/12 kiểm thiết bị theo Roadmap).

- [ ] Máy chiếu và máy demo: ⏳ Chốt mỗi người demo trên máy mình (đổi dây HDMI giữa các phần) hay dùng chung một máy.
- [ ] Terminal, VS Code, trình duyệt phóng chữ to (Ctrl + dấu cộng) để cuối phòng đọc được output.
- [ ] Mạng ổn định (Claude cần mạng; Semgrep ruleset OWASP tải từ registry).
- [ ] Docker Desktop đang chạy, đã tải sẵn image: `semgrep/semgrep:1.180.0`, `ghcr.io/zaproxy/zaproxy:stable`.
- [ ] EShop backend chạy ở `:3000`, database vừa reseed:

    ```bash
    cd eshop-sut/backend && node database.js && node server.js
    ```
- [ ] `eshop-sut` đang ở bản còn lỗi: `git -C eshop-sut status` không có thay đổi (chưa áp `fix_a01.patch`).
- [ ] An: Chạy sẵn 2 lệnh quét (mục 5.2) ở 2 cửa sổ Git Bash, bắt đầu ít nhất 5 phút trước giờ Group05 lên, để nguyên output. VS Code mở sẵn 2 tab: `eshop-sut/backend/server.js` (dòng 142) và `scripts/semgrep_eshop_rules.yaml`.
- [ ] Hương: Trình duyệt mở sẵn `admin/weekly/W04/23120046/zap_baseline_api.html`. VS Code mở sẵn 2 tab: `scripts/zap/a01_access_control.yaml`, `scripts/zap/a01_bola_orders.csv`. Git Bash ở thư mục gốc repo; một terminal riêng cho backend.
- [ ] Ngọc: Claude Code đã đăng nhập; VS Code mở sẵn `scripts/ai_triage/promptD_fr09_coupon_filled.txt`; PowerShell mở sẵn.
- [ ] Activity: Trang đã đăng, link + QR có trên slide Activity; một tab trình duyệt mở sẵn trang bảng xếp hạng (địa chỉ trang thêm `?board`); bảng xếp hạng đã xóa kết quả tập dượt (`activity/web/README.md`, mục "Trước mỗi buổi"); có bản in worksheet.
- [ ] Dự phòng: Mở sẵn trong tab các file output đã lưu (bảng ở mục 3) và video offline.

## 5. Lời nói và thao tác từng phần

### 5.1 Mở đầu (0:00–1:00, Ngọc)

**0:00–0:15** Slide "Kiểm thử bảo mật EShop".

> "Phần trước các bạn đã nghe kiểm thử bảo mật là gì. Group05 đi tiếp bằng một câu hỏi thực tế: Trên cùng một ứng dụng bán hàng là EShop, mỗi công cụ tìm ra lỗi nào và bỏ sót lỗi nào. Nhóm dùng ba công cụ: Semgrep đọc source code, OWASP ZAP gọi vào app đang chạy, và AI là Claude."

**0:15–1:00** Slide "OWASP Top 10:2025: Nhóm phụ trách năm mục".

> "OWASP Top 10 là danh sách 10 nhóm lỗi bảo mật web phổ biến nhất. Nhóm phụ trách năm mục, cộng thêm SSRF. Mỗi mục một câu, kèm ví dụ trên EShop:"
>
> "A01, Broken Access Control: Người dùng làm được việc mình không được phép. Ví dụ tài khoản thường xem được danh sách user của admin."
>
> "A05, Injection: Chữ người dùng nhập bị chạy như một phần của lệnh. Ví dụ ô tìm kiếm bị ghép thẳng vào câu SQL."
>
> "A06, Insecure Design: Code chạy đúng như được viết, nhưng thiết kế thiếu một quy tắc nghiệp vụ. Ví dụ server tin tổng tiền do trình duyệt gửi lên, nên gửi 1 đồng vẫn đặt được đơn."
>
> "A09, Security Logging and Alerting Failures: Có sự kiện bảo mật xảy ra, như đăng nhập sai liên tục, mà không có log, nên không ai biết."
>
> "A10, Mishandling of Exceptional Conditions: Xử lý lỗi sai. Ví dụ gửi nguyên thông báo lỗi của database về cho người dùng."
>
> "Và SSRF: Server gọi tới một địa chỉ lấy từ request, nên kẻ tấn công có thể mượn server gọi vào mạng nội bộ. Từ bản 2025, SSRF nằm trong A01, nhưng nhóm kiểm riêng."

### 5.2 Semgrep (1:00–3:40, An)

**Trước giờ lên** (Git Bash, thư mục gốc repo; mỗi lệnh mất khoảng 2,5–3 phút trên Docker Desktop, chạy ở 2 cửa sổ riêng):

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

**1:00–1:15** Cửa sổ 1, chỉ vào dòng lệnh.

> "Semgrep là công cụ SAST, tức là kiểm tĩnh: Nó đọc source code, không cần chạy app. Cách làm: Semgrep có các rule, mỗi rule mô tả một mẫu code nguy hiểm. Chỗ nào trong code khớp mẫu thì Semgrep báo, mỗi chỗ gọi là một finding."
>
> "Nhóm demo Semgrep trên A05 và A10, vì hai loại lỗi này lộ ra ngay trên một dòng code, đúng kiểu Semgrep tìm. Với A06 và A09, Semgrep không báo gì: Nó không biết quy tắc nghiệp vụ, và không báo được đoạn code bị thiếu."
>
> "Lệnh này chạy Semgrep trong Docker. Chữ `p/owasp-top-ten` là bộ rule có sẵn cho OWASP Top 10, Semgrep tải về từ kho rule của nó. Ba thư mục cuối là backend và hai frontend của EShop. Lệnh mất gần 3 phút nên mình đã chạy trước."

**1:15–1:45** Cửa sổ 1, kéo xuống khung "Scan Summary", rồi kéo lên phần finding.

> "Khung Scan Summary ở cuối: `Rules run: 75` là đã chạy 75 rule, `Targets scanned: 50` là đã đọc 50 file, `Parsed lines` gần 100% là Semgrep hiểu được gần như mọi dòng code. Kết quả: `Findings: 3`."
>
> "Kéo lên xem 3 finding: Cả ba đều mang tên rule `hardcoded-jwt-secret`, nghĩa là khóa ký token đăng nhập bị viết thẳng trong code. Thực ra đây chỉ là một khóa, bị dùng ở ba chỗ. Còn lỗi injection thì không thấy cái nào, dù Semgrep đã đọc hết các file."

**1:45–2:10** VS Code, `eshop-sut/backend/server.js` dòng 142 và 144, rồi tab `scripts/semgrep_eshop_rules.yaml`.

> "Đây là lỗi mà bộ rule bỏ sót. Dòng 142 lấy chữ người dùng gõ vào ô tìm kiếm. Dòng 144 ghép thẳng chữ đó vào câu SQL bằng dấu `${...}`. Người dùng gõ một đoạn SQL là database chạy luôn đoạn đó."
>
> "Lỗi này nhóm đã biết từ trước, lúc rà code EShop có AI hỗ trợ. Chạy ruleset OWASP thì không thấy. Thử 13 ruleset công khai, chỉ ruleset cho Express bắt được. Nên nhóm nhờ Claude viết rule theo đúng mẫu lỗi này, rồi chạy thử để chắc rule bắt đúng. Từ giờ mỗi lần code đổi, chạy lại rule là biết lỗi còn hay không."
>
> "Đây là file rule: `id` là tên rule, `message` là câu Semgrep sẽ in ra khi bắt được, và `pattern-regex` là mẫu cần tìm: Một câu SQL có SELECT, INSERT, UPDATE hoặc DELETE, viết trong dấu backtick và có chứa `${`. File có ba rule như vậy."

**2:10–3:20** Cửa sổ 2, output custom rule. Chỉ vào từng phần của finding SQL injection (dòng 144):

> "Đây là output khi chạy ba rule tự viết. Đọc một finding từ trên xuống: Dòng đầu là file, `eshop-sut/backend/server.js`. Dòng có mũi tên là tên rule bắt được, `eshop-sqli-template-string`. Số mũi tên là mức độ: Ba mũi tên là mức ERROR, hai mũi tên là WARNING, do mình đặt trong file rule. Đoạn chữ bên dưới là message mình viết: Lỗi gì và nên sửa thế nào. Cuối cùng là số dòng 144 và đúng dòng code bị bắt."
>
> "Kéo xuống khung Summary: 3 rule, 25 file, vì rule chỉ áp cho file JavaScript, và 20 finding. Gồm 1 SQL injection ở dòng 144, 4 chỗ dùng `dangerouslySetInnerHTML` ở hai frontend, tức là in HTML thô nên có thể bị XSS, và 15 chỗ gửi nguyên thông báo lỗi SQL về cho người dùng, là lỗi A10."

**3:20–3:40** Vẫn để màn hình output.

> "Hai điều rút ra. Một: 0 finding không có nghĩa là 0 lỗi, tên bộ rule có chữ OWASP không có nghĩa nó bắt được mọi lỗi OWASP. Hai: Số finding không phải số lỗi, 3 finding lúc nãy chỉ là một khóa. Mỗi finding chỉ là manh mối, nhóm xác nhận lại bằng cách gửi request thật."

Dự phòng: Lệnh nào lỗi hoặc chưa chạy xong thì mở output đã lưu trong VS Code: `admin/weekly/W08/23120017/semgrep_rerun_13-11.txt` (ruleset OWASP), `admin/weekly/W08/23120017/semgrep_custom_rules_13-11.txt` (custom rule), và giải thích y như trên. Không mở được file thì chiếu slide "Ruleset OWASP chỉ báo một khóa viết cứng" và "Tự viết rule: bắt được lỗi mà ruleset bỏ sót".

### 5.3 ZAP (3:40–6:20, Hương)

**3:40–3:55** Trình duyệt, tab `zap_baseline_api.html`.

> "OWASP ZAP là công cụ DAST, tức là kiểm động: Nó không đọc code, mà gửi request HTTP vào app đang chạy rồi xem server trả về gì, giống một người dùng thật."
>
> "Nhóm demo ZAP trên A01, vì lỗi phân quyền chỉ lộ ra khi gọi thật bằng những người dùng khác nhau. ZAP còn bắt được lỗi cấu hình header như trong report baseline, và có chế độ quét chủ động nhắm vào injection. Chế độ này nhóm chưa chạy trên EShop."

**3:55–4:20** Vẫn tab report baseline (file đã lưu từ lần quét trước, không chạy lại trên lớp).

> "Đây là report của quét baseline, kiểu quét tự động của ZAP: Nó tự dò các địa chỉ của app rồi xem từng response, không đăng nhập và không gửi dữ liệu tấn công. Bảng Summary of Alerts: Không có mức High, 2 Medium, 3 Low, 1 Informational. Bảng Alerts bên dưới: Các cảnh báo đều về header, như CSP, Cross-Domain Misconfiguration, tức là server thiếu vài dòng cấu hình bảo mật trong response."
>
> "Dòng Count of total endpoints: ZAP chỉ tìm được 5 địa chỉ, phần lớn trả 404. Nó không biết EShop có những API nào, càng không biết user thường không được gọi API của admin. Nên 5 lỗi phân quyền A01 không có trong report."

**4:20–4:50** VS Code, tab `scripts/zap/a01_access_control.yaml`, request STT1; rồi tab `a01_bola_orders.csv`.

> "Nên mình phải nói cho ZAP biết. Đây là file plan, ZAP đọc file này và làm theo. Mỗi khối dưới `requests` là một request: `url` là API gọi tới, ở đây là danh sách user của admin; `headers` gửi kèm token của user thường; và `responseCode: 403` là mã mà một server an toàn phải trả, nghĩa là từ chối. ZAP gửi request, so mã thật với mã này. Lệch thì ZAP báo, đó là finding. Cách này gọi là checkpoint."
>
> "File CSV này là dữ liệu cho một request khác: User test đọc đơn hàng theo id. Mỗi dòng là một đơn: Ai đặt, và mã mong đợi. Đơn của mình thì 200, đọc được; đơn của admin thì 404, không được thấy. ZAP chạy cùng một request cho từng dòng, gọi là data-driven."

**4:50–5:35** Terminal (Git Bash, thư mục gốc repo, backend đang chạy):

```bash
scripts/zap/run_a01.sh eshop-sut /tmp/zap_before
```

Kết quả phải thấy: Các dòng `Expected : 403 Received : 200`, `Expected : 401 Received : 200`, `Expected : 400 Received : 200`; cuối cùng `data-driven BOLA: 10 rows, 4 checkpoint mismatches` và `role = admin`.

Lời nói trong lúc chạy, chỉ vào từng đoạn khi nó hiện ra:

> "Một lệnh chạy hết. Script reseed database, đăng nhập bằng tài khoản admin và tài khoản test để lấy token, đặt các đơn hàng theo file CSV, rồi mới gọi ZAP."
>
> "Khối dài các dòng `Job a01-checkpoints set ...` là ZAP đọc file plan và in lại từng request. Token được che thành `<JWT redacted>` để không lộ."
>
> "Dòng `requesting URL` là lúc ZAP gửi request. Ngay sau đó là dòng `Difference in response code`: Expected 403, Received 200. Nghĩa là mong server từ chối, nhưng server trả về danh sách user. Đây là một finding."
>
> "Cuối cùng, `Automation plan warnings` gom lại mọi chỗ lệch. Dòng `data-driven BOLA: 10 rows, 4 checkpoint mismatches`: Trong 10 đơn ở file CSV, user test đọc được 4 đơn của admin. Dòng `role = admin`: Có một request gửi kèm role admin khi user sửa hồ sơ, server nhận luôn, và tài khoản test giờ là admin thật."

**5:35–6:05** Áp bản sửa, khởi động lại backend, chạy lại đúng lệnh:

```bash
git -C eshop-sut apply ../scripts/zap/fix_a01.patch
# Terminal backend: Ctrl+C rồi chạy lại  node server.js
scripts/zap/run_a01.sh eshop-sut /tmp/zap_after
```

Kết quả phải thấy: `Automation plan succeeded!`, `data-driven BOLA: 10 rows, 0 checkpoint mismatches`, `role = user`.

> "Giờ áp bản sửa vào code EShop, khởi động lại backend, chạy lại đúng lệnh lúc nãy. Không còn dòng Difference nào, ZAP in `Automation plan succeeded!`. 0 chỗ lệch, và role vẫn là user. Cùng một plan vừa chứng minh bản sửa có tác dụng, vừa giữ lại để chạy mỗi lần code đổi, gọi là regression test."

**6:05–6:20** Vẫn để màn hình output.

> "Điều rút ra: Report baseline sạch không có nghĩa là app hết lỗi. ZAP không biết ai được làm gì, nên mình phải ghi ra câu trả lời đúng cho từng request."

Sau buổi (không làm trên lớp): Trả EShop về bản còn lỗi bằng `git -C eshop-sut apply -R ../scripts/zap/fix_a01.patch` rồi khởi động lại backend.

Dự phòng: Mọi request đều ra 403 (token không được thay vào header) hoặc lệnh lỗi thì dừng, mở output đã lưu trong VS Code: `scripts/zap/out/before/zap_a01_run.txt`, `scripts/zap/out/after/zap_a01_run.txt`, và giải thích y như trên. Không mở được thì chiếu slide "PoC: Trước khi sửa, ZAP chỉ ra cả 5 lỗi" và "Sau khi sửa: Cùng lệnh, không còn chỗ lệch".

### 5.4 AI (6:20–9:00, Ngọc)

**6:20–6:35** Claude Code, phiên mới.

> "Phần cuối là AI, ở đây là Claude chạy trong Claude Code."
>
> "Nhóm demo AI trên A06, vì đây là loại lỗi cả hai tool kia đều bỏ sót: Code làm khác yêu cầu, mà Semgrep và ZAP không đọc yêu cầu. Còn AI thì nhóm dùng ở mọi mục: Phân loại finding của Semgrep, soạn plan cho ZAP, rà log cho A09."

**6:35–7:15** VS Code, `scripts/ai_triage/promptD_fr09_coupon_filled.txt`: Copy toàn bộ, dán vào Claude Code, gửi. Trong lúc chờ (khoảng 40 giây), cuộn file prompt trong VS Code và chỉ vào từng phần:

> "Đây là Prompt D, một trong các mẫu prompt nhóm viết. Dòng đầu dặn AI chỉ trả lời dựa trên đoạn văn này, không đọc file nào khác, để mình biết chắc nó chỉ dựa vào input mình đưa."
>
> "Phần thứ nhất là yêu cầu FR-09 về mã giảm giá, chép từ tài liệu của EShop. Bảng có 5 điều kiện phải thỏa hết: C1 mã tồn tại, C2 còn hạn, C3 đơn hàng lớn hơn hoặc bằng mức tối thiểu, C4 người dùng đã đăng nhập, C5 chưa dùng hết lượt. Bên dưới là công thức tính tiền giảm."
>
> "Phần thứ hai là đoạn code xử lý mã giảm giá, từ dòng 362 đến 454, có số dòng thật để AI trích lại được. Cuối cùng là 4 câu hỏi: Code có ép đủ từng điều kiện không, lạm dụng bằng request nào, giá trị nào đang tin client, và trích dòng code làm bằng chứng."

**7:15–7:55** Claude Code, câu trả lời. Chỉ vào từng phần:

> "Phần 1 là bảng: Cột Rule là từng điều kiện, cột Verdict là kết luận. Enforced là code có kiểm, Partly là kiểm một phần, Not enforced là không kiểm. AI chỉ ra 4 lỗi. C3: Code dùng dấu lớn hơn, trong khi yêu cầu là lớn hơn hoặc bằng. C4: Không cần đăng nhập vẫn áp được mã. C5: Số lần dùng được kiểm theo user id do client tự gửi, và lượt dùng chỉ được ghi nếu client tự gọi thêm một API khác. Và công thức phần trăm sai."
>
> "Phần 2 là request cụ thể để lạm dụng từng lỗi. Phần 4 trích đúng dòng code, ví dụ dòng 379 so sánh bằng dấu lớn hơn. Cuối câu trả lời có mục Depends on code not shown: AI tự ghi những chỗ nó không chắc vì không được xem code đó."

Câu trả lời mỗi lần chạy có thể khác bản đã lưu: Đọc câu trả lời thật, đối chiếu với `scripts/ai_triage/promptD_fr09_claude_output.md` mục 2 và slide "Prompt D tìm ra 4 lỗi coupon mà tool bỏ sót".

**7:55–8:40** PowerShell (backend đang chạy):

```powershell
$base = "http://localhost:3000"
Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" -Body '{"code":"SAVE10","total_amount":500000}'
try { Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" -Body '{"code":"SAVE10","total_amount":300000}' } catch { "HTTP " + $_.Exception.Response.StatusCode.value__; $_.ErrorDetails.Message }
```

Kết quả phải thấy: Lệnh đầu in các dòng `success`, `coupon_id`, `discount_amount`, `final_amount`, `message`, với `success: True`, `discount_amount: -4500000`, `final_amount: 5000000`. Lệnh sau in `HTTP 400` và một dòng JSON có `error`.

> "Kết luận của AI chỉ là giả thuyết, nên mình kiểm bằng request thật. Lệnh này gửi một request áp mã SAVE10, giảm 10%, cho đơn 500 nghìn, và không gửi token đăng nhập."
>
> "PowerShell in response ra từng dòng. `success: True`: Không đăng nhập vẫn áp được mã, lỗi C4 là thật. `discount_amount` là số tiền được giảm: Âm 4 triệu rưỡi, và `final_amount`, số phải trả, là 5 triệu cho đơn 500 nghìn. Công thức sai là thật."
>
> "Lệnh thứ hai: Cùng mã, đơn đúng bằng mức tối thiểu 300 nghìn. Server trả `HTTP 400` kèm câu báo đơn chưa đủ giá trị tối thiểu, dù yêu cầu cho phép. Lỗi dấu lớn hơn cũng là thật."

**8:40–9:00** Vẫn để màn hình PowerShell.

> "Điều rút ra: AI chỉ tốt bằng input. Lần đầu nhóm không đưa đoạn code thanh toán, AI bỏ sót lỗi đơn 1 đồng; đưa vào thì nó tìm ra. AI cũng hay nói chắc hơn bằng chứng, nên mọi kết luận phải kiểm lại bằng request thật, như vừa làm."

Dự phòng: Mất mạng hoặc Claude chậm thì mở câu trả lời đã lưu `scripts/ai_triage/promptD_fr09_claude_output.md` mục 2 và giải thích y như trên. Backend lỗi thì chiếu slide "Kiểm lại AI bằng request thật trên EShop".

### 5.5 Tổng kết (9:00–9:30, Ngọc)

Slide "Loại lỗi nào thì dùng cách nào để tìm" (còn giờ thì dừng vài giây), rồi "Ba điều cần nhớ khi kiểm thử bảo mật".

> "Ba điều cần nhớ. Một, mỗi tool chỉ thấy một phần: SAST đọc code, DAST gọi app, không cái nào biết quy tắc nghiệp vụ. Hai, triage mới là phần tốn công: 13 finding Semgrep chỉ có 3 gốc lỗi, còn report ZAP sạch trong khi 5 lỗi phân quyền vẫn khai thác được. Ba, AI nhanh nhưng phải kiểm: Đưa nó yêu cầu và nguyên đoạn code, rồi gửi lại request để xác nhận."

Deck hiện còn để slide Activity đứng trước slide "Ba điều cần nhớ": ⏳ Đảo thứ tự khi sửa slide. Chưa sửa thì bấm qua slide Activity rồi quay lại.

### 5.6 Activity (9:30–14:30, Ngọc điều phối)

Slide "Activity: False-Positive Triage Sprint" (link + QR).

> "Giờ tới lượt các bạn. Quét mã QR, nhập tên nhóm hoặc tên mình. Các bạn có 5 phút cho 12 thẻ, là 12 finding Semgrep thật trên EShop. Mỗi thẻ chọn một nhãn: Lỗi thật, báo động giả, hay chưa đủ thông tin. Bước cuối là tìm những thẻ cùng một lỗi. Nộp xong sẽ thấy đáp án, và ai đúng nhiều nhất, nhanh nhất sẽ đứng đầu bảng."

Thao tác:
- Chuyển sang tab bảng xếp hạng (`?board`), để chiếu suốt 5 phút. An, Hương đi xem các nhóm có vào được trang không.
- Còn khoảng 30 giây: "Còn 30 giây, các bạn nộp bài nhé." Hết 5 phút trang tự nộp.
- Còn giờ thì nói 1 câu về thẻ P1 (C03): "Thiếu bảo vệ CSRF nghe nguy hiểm, nhưng EShop gửi token qua header chứ không dùng cookie, nên CSRF không áp dụng: Báo động giả."

Dự phòng: Trang lỗi hoặc mất mạng thì phát bản in worksheet, làm P1 và P2, người điều phối công bố đáp án theo `activity/Activity_Answer_Key.md` mục 0.

### 5.7 Q&A (14:30–15:00, cả nhóm)

> "Cảm ơn các bạn. Nhóm xin nhận câu hỏi."

Câu hỏi có thể gặp (gợi ý trả lời ngắn, người phụ trách tool trả lời):
- "Vì sao ruleset OWASP bỏ sót SQL injection?" (An): Ruleset chỉ bắt các mẫu nó có rule. Trong 13 ruleset công khai nhóm đã chạy, chỉ `p/expressjs` bắt được dòng 144; vì vậy nhóm tự viết rule.
- "ZAP có cần biết mật khẩu, tài khoản không?" (Hương): Có. Script đăng nhập bằng tài khoản mẫu của EShop để lấy token, rồi gửi cùng một request bằng nhiều danh tính khác nhau.
- "AI có thay được Semgrep, ZAP không?" (Ngọc): Không. AI cần input là output của tool hoặc yêu cầu và code; nó bỏ sót những gì không có trong input, và mọi kết luận phải kiểm bằng request thật.

## 6. Nếu trễ giờ thì cắt theo thứ tự

1. Phần AI: Bỏ 2 request PowerShell, nói kết quả đã kiểm bằng slide "Kiểm lại AI bằng request thật trên EShop".
2. Phần ZAP: Không chạy lại sau bản sửa, nói kết quả bằng slide "Sau khi sửa: Cùng lệnh, không còn chỗ lệch".
3. Phần Semgrep: Không mở file rule, chỉ nói "nhóm tự viết rule cho đúng mẫu này".
4. Bỏ slide "Loại lỗi nào thì dùng cách nào để tìm" ở phần tổng kết.
5. Activity: Nhắc các nhóm làm tối thiểu P1, P2.

Không cắt: Phần giải thích 6 mục OWASP ở mở đầu; phần giải thích màn hình tool; ít nhất 1 tính năng truyền thống + 1 tính năng AI chạy live; phần tổng kết (tiêu chí 8 của phiếu đánh giá).

## 7. Còn chờ chốt

- ⏳ An: Đo lại thời gian và thử chạy sẵn 2 lệnh quét cùng lúc ở buổi demo nội bộ (chạy song song có thể chậm hơn 3 phút mỗi lệnh); sửa lời phần Semgrep nếu cần.
- ⏳ Hương: Đo thời gian `run_a01.sh` (2 lần) và bước khởi động lại backend; nếu vượt 2 phút 40 giây thì cắt theo mục 6; sửa lời phần ZAP nếu cần. Lệnh ZAP mới chạy trên Linux; demo trên Windows thì thử trước theo ghi chú Git Bash ở User_Guide §2.3.
- ⏳ Mỗi phần demo có thêm câu "vì sao demo tool này trên mục này" (Semgrep có thêm đoạn vì sao tự viết rule), dài thêm khoảng 10–15 giây; mốc giờ trong mục 5 chưa tính phần này. Bấm giờ ở buổi demo nội bộ; lố thì cắt theo mục 6.
- ⏳ Mở đầu: Bấm giờ phần giải thích 6 mục OWASP; nếu quá 45 giây thì rút ví dụ của A09, A10 và SSRF.
- ⏳ Video dự phòng: Ghi tên video và timestamp cho từng phần khi Hương dựng xong (T2 23/11 – T4 25/11).
- ⏳ Slide: Đảo slide "Ba điều cần nhớ" lên trước Activity; gắn link + QR activity khi trang được đăng. Slide "OWASP Top 10:2025: Nhóm phụ trách năm mục" đang ở phần Kiến thức chung, cần nhảy tới khi chiếu hoặc chuyển lên sau slide bìa.
- ⏳ Máy chiếu: Mỗi người một máy hay dùng chung một máy.
- ⏳ Mốc giờ: Bấm giờ thật ở buổi demo nội bộ CN 22/11, chấm bằng phiếu của lớp (8 tiêu chí + điểm 1–10).
