# Prompt Log — Trần Thanh An (23120017) — Tuần W04

Nguyên văn phiên làm việc với Claude Code (giờ VN). Chỉ gồm prompt THẬT do SV gõ + phần trả lời dạng text của Claude; đã bỏ message hệ thống, marker ngắt, ngữ cảnh IDE và nội dung tool.

## Prompt 1 — 15:56 15/10/2026

```text
Mình là An (MSSV 23120017), trong nhóm T09 Security Testing. Đọc phân công chính thức ở admin/Phan_cong.md và admin/Roadmap_15-23.md, cùng danh sách lỗi chính thức của nhóm ở docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md. Tóm tắt phạm vi của mình: những lỗi nào (theo STT trong bảng gộp) và việc cần làm tuần này. File docs/khao-sat/23120017_EShop_Vulnerability_List.md chỉ là bài khảo sát cá nhân tuần trước của mình, dùng để tham khảo, không phải nguồn chính thức. Chưa sửa file nào.
```

**Claude:**

An, đây là phạm vi của bạn theo [Phan_cong.md](admin/Phan_cong.md), [Roadmap_15-23.md](admin/Roadmap_15-23.md) và bảng gộp [EShop_Danh_sach_loi_gop_nhom.md](docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md). Mình chưa sửa file nào.

## Vai trò
- **Mảng lỗ hổng:** A05 Injection và A10 Mishandling of Exceptional Conditions
- **Công cụ:** Semgrep (SAST). Bạn lo cài đặt, viết hướng dẫn và viết custom rule.
- **Việc dùng chung:** PoC SQLi + XSS. Đây là phần demo chính, và rubric yêu cầu ít nhất 2 PoC thật, có so sánh cách sửa của AI với cách sửa thật.

## Lỗi bạn phụ trách (theo STT trong bảng gộp)

**A05 Injection, demo được trên EShop (4 lỗi):**

| STT | Lỗi | Vị trí | Mức độ |
|---|---|---|---|
| 23 | SQLi qua `search` (ghép thẳng vào câu `LIKE`) | `backend/server.js:144` | Cao |
| 24 | DOM XSS qua từ khóa tìm kiếm (`dangerouslySetInnerHTML`) | `frontend-web/src/pages/Home.jsx:64` | Trung bình |
| 25 | HTML không an toàn qua `user.name` | `frontend-web/src/App.jsx:27`, `server.js:20,118` | Trung bình |
| 26 | Stored XSS qua `shipping_address`, hiện ra ở trang admin | `server.js:297` → `frontend-admin/src/App.jsx:801` | Cao |

**A05, CVE minh họa (STT 27–37, 11 mục):** chỉ dùng cho phần lý thuyết, không demo trên EShop.
- SQLi: MOVEit, Ivanti EPM, FortiClient EMS, WhatsUp Gold
- Command/argument injection: PHP-CGI, Sophos, Cisco IOS XE
- Template/code injection: Confluence, ServiceNow, Ivanti EPMM, SharePoint

**A10 Exceptional Conditions (4 lỗi):**

| STT | Lỗi | Vị trí | Ghi chú |
|---|---|---|---|
| 59 | Lộ thông báo lỗi SQL (`err.message` được render bằng `__html`) | `server.js:149`, `Home.jsx:71` | Trung bình, đi chung với SQLi |
| 60 | Import CSV không có transaction/rollback (trái với FR-16) | `server.js:199–243` | Trung bình |
| 61 | Callback bỏ qua `err` | `server.js:113,345`… | Thấp, hợp để viết custom rule Semgrep |
| 62 | Sản phẩm không tồn tại vẫn trả `200 {}` | `server.js:161` | Thấp, bảng ghi là lỗi ngữ nghĩa API, chưa đủ căn cứ coi là lỗ hổng |

Tính ra bạn có **8 lỗi demo được (23–26, 59–62)** và 11 CVE lý thuyết. Bảng gộp ghi tất cả các lỗi này mới được tìm bằng đọc code, **chưa chạy Semgrep hay ZAP**. Vì vậy kết quả Semgrep tuần này sẽ là bằng chứng công cụ đầu tiên.

## Việc cần làm tuần này (15/10 → 23/10)

| Ngày | Việc |
|---|---|
| **15/10** | Cài Semgrep (nếu Windows khó thì dùng Docker/WSL). Chạy `semgrep --config p/owasp-top-ten eshop-sut/`, lưu output và screenshot |
| **16/10** | Hoàn tất scan, commit output, điền phần AI. Viết nháp lý thuyết A05. Ngọc nộp weekly trong ngày này, nên phần của bạn cần có trước đó |
| **17/10** | PoC **SQLi** (#23) + 1 **XSS** (nên chọn #26 stored XSS sang admin, tác động rõ nhất). Viết mục A05 theo khung 6 bước |
| **18/10** | Hoàn tất A05 + A10 (#59, #60…). Viết **custom rule Semgrep** (ví dụ cho #61, hoặc sink `dangerouslySetInnerHTML`) |
| **19/10** | Rà lại và nộp phần của bạn vào báo cáo chung |
| **20/10** | Chuẩn bị đoạn demo SAST (Semgrep + AI triage) |
| **21/10** | Quay đoạn video của mảng mình |
| **22/10** | Review chéo |
| **23/10** | Cả nhóm ghép zip và nộp trước nửa đêm |

**Khung 6 bước cho mỗi lỗi:** cách hoạt động → Semgrep tìm ra thế nào → AI tìm ra thế nào → PoC → cách sửa (AI vs thật) → tool nào bỏ sót hoặc báo sai.

**Phần góp cho việc chung:**
- Vài thẻ cho Activity Worksheet (False-Positive Triage Sprint)
- Ví dụ "Semgrep đánh lừa" cho mục Failure Modes, trong đó #24, #25 và #62 là ứng viên tốt vì bảng gộp ghi chúng chưa xác nhận khai thác được
- Chạy prompt template AI của Ngọc trên các lỗi của bạn

## Cần lưu ý
- File weekly [admin/weekly/W04/23120017.md](admin/weekly/W04/23120017.md) của bạn hiện **đang trống**, và hạn gom weekly là 16/10.
- Roadmap ghi 15/10 là thứ Tư, nhưng 15/10/2026 là thứ Năm. Ngày tháng vẫn khớp, chỉ thứ bị lệch.

## Prompt 2 — 15:58 15/10/2026

```text
Hướng dẫn mình chạy Semgrep trên Windows. Máy có Docker, WSL và Python 3.12. So sánh nhanh 3 cách và chọn cách ổn định nhất. Sau đó chạy semgrep --version để xác nhận cài được.
```

**Claude:**

Docker daemon đang chạy, WSL Ubuntu có sẵn, Python 3.12.8, chưa cài Semgrep. Mình chọn Docker và kéo image chính thức:

**Claude:**

Image đã có sẵn trên máy. Giờ thử mount repo vào container để chắc chắn quét được code:

**Claude:**

Semgrep chạy được: `docker run --rm semgrep/semgrep semgrep --version` trả về **1.180.0**. Image `semgrep/semgrep:latest` đã có sẵn trên máy nên không phải tải lại. Mình cũng thử mount repo vào container và container thấy được thư mục `eshop-sut/`. Mình chưa chạy lần quét nào và chưa sửa file nào.

## So sánh 3 cách

| Cách | Ưu điểm | Nhược điểm | Độ ổn định |
|---|---|---|---|
| **Docker** (`semgrep/semgrep`) | Image chính thức, môi trường Linux chuẩn. Không đụng tới Python của máy. Cả nhóm chạy cùng một môi trường. | Image khá nặng. Cần Docker Desktop đang chạy. Lệnh mount dài hơn. | **Cao nhất** |
| **WSL** (`pip install semgrep` trong Ubuntu) | Chạy nhanh, gõ lệnh gọn. | Phải cài thêm pip/venv trong Ubuntu. Quét file trên ổ `D:` qua `/mnt/d` thì chậm. Mỗi máy một môi trường. | Cao |
| **Python native Windows** (`pip install semgrep`) | Không cần thêm công cụ gì. | Semgrep hỗ trợ Windows native ở mức hạn chế/beta, hay gặp lỗi encoding (cp1252), đường dẫn và một số rule. | Thấp nhất |

**Mình chọn Docker** vì nó ổn định và tái lập được trên máy cả nhóm. Lý do này cũng nên ghi vào mục Install và Troubleshooting của User Guide.

## Lệnh dùng trên PowerShell (đứng ở thư mục gốc repo)

```powershell
# Kiểm tra phiên bản
docker run --rm semgrep/semgrep semgrep --version

# Quét EShop bằng bộ rule OWASP Top 10 (việc của ngày 15/10)
docker run --rm -v "${PWD}:/src" -w /src semgrep/semgrep `
  semgrep --config p/owasp-top-ten eshop-sut/
```

Lưu ý:
- **Git Bash** tự đổi đường dẫn kiểu `/src`, nên phải thêm `MSYS_NO_PATHCONV=1` trước lệnh và dùng `$(pwd -W)` thay cho `${PWD}`. Chạy bằng PowerShell thì không cần.
- `p/owasp-top-ten` tải rule từ registry của Semgrep, nên máy cần có mạng. Không cần đăng nhập.
- Nên xuất kết quả ra file để làm minh chứng, ví dụ thêm `--json -o semgrep-owasp.json` hoặc `--sarif -o semgrep-owasp.sarif`.
- Để báo cáo tái lập được, nên khóa phiên bản bằng `semgrep/semgrep:1.180.0` thay cho `latest`.

Nếu muốn, mình chạy luôn lần quét `p/owasp-top-ten` trên `eshop-sut/` và lưu output.

## Prompt 3 — 16:09 15/10/2026

```text
Chạy Semgrep với ruleset p/owasp-top-ten trên eshop-sut/ (backend, frontend-web, frontend-admin). Lưu kết quả dạng text vào admin/weekly/W04/23120017/semgrep_owasp.txt và dạng JSON vào admin/weekly/W04/23120017/semgrep_owasp.json. Tóm tắt số finding theo file và theo rule.
```

**Claude:**

Chỉ ra 3 finding. Kiểm tra JSON để đếm theo file/rule và xem có lỗi parse không:

**Claude:**

Semgrep không bắt được SQLi hay XSS nào, nên mình kiểm tra xem frontend có thực sự được quét không và xem code tại các vị trí đã biết:

**Claude:**

Mình đã chạy xong. Lần quét bằng `p/owasp-top-ten` chỉ ra **3 finding, cả 3 cùng một rule, và không finding nào thuộc mảng A05/A10 của bạn**. Có nghĩa là Semgrep bỏ sót SQLi #23 và cả 3 lỗi XSS #24–26, dù code lỗi nằm ngay trong các file đã được quét.

## Kết quả
- Text: [admin/weekly/W04/23120017/semgrep_owasp.txt](admin/weekly/W04/23120017/semgrep_owasp.txt)
- JSON: [admin/weekly/W04/23120017/semgrep_owasp.json](admin/weekly/W04/23120017/semgrep_owasp.json)
- Lệnh chạy: Docker `semgrep/semgrep:1.180.0`, quét 3 thư mục `backend`, `frontend-web`, `frontend-admin`, không quét `frontend-mobile`.
- Semgrep chạy 75 rule trên 50 file (backend 6, frontend-web 27, frontend-admin 17). Có 0 lỗi parse, nên không phải do Semgrep đọc hỏng file.
- Semgrep chỉ quét file được git theo dõi, nên `node_modules` không bị quét.

**Theo file**

| File | Số finding |
|---|---|
| `eshop-sut/backend/server.js` | 2 (dòng 51, 105) |
| `eshop-sut/backend/test_profile.js` | 1 (dòng 4) |
| Tất cả file frontend | 0 |

**Theo rule**

| Rule | Số finding | Mức |
|---|---|---|
| `javascript.jsonwebtoken.security.jwt-hardcode.hardcoded-jwt-secret` | 3 | WARNING |

Finding này là lỗi JWT secret hard-code, thuộc nhóm crypto/xác thực, không thuộc phạm vi của bạn. Finding ở `test_profile.js` nằm trong file test, cần xem lại xem có đáng tính là lỗi không.

## Semgrep bỏ sót gì

Mình đã mở code và xác nhận các lỗi có thật ở đúng vị trí trong bảng gộp:

| STT | Code thực tế | Semgrep |
|---|---|---|
| 23 SQLi | `server.js:143`: `` `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'` `` rồi đưa vào `db.all(query, ...)` | Không báo |
| 59 Lộ lỗi SQL | `server.js:147`: `` .send(`<h1>Database Error</h1><p>${err.message}</p>`) `` | Không báo |
| 24 DOM XSS | `Home.jsx:64`: `dangerouslySetInnerHTML={{ __html: search }}` | Không báo |
| 25 XSS qua tên | `frontend-web/src/App.jsx:27` | Không báo |
| 26 Stored XSS | `frontend-admin/src/App.jsx:801` | Không báo |

Mình đoán nguyên nhân như sau, nhưng **chưa kiểm chứng**:
- Bộ `p/owasp-top-ten` có thể không chứa rule nào cho cách gọi `db.all` của sqlite3.
- Rule `dangerouslySetInnerHTML` có thể chỉ nằm trong bộ `p/react`.

Đây là dữ liệu rất tốt cho mục **"Công cụ nào bỏ sót"** và **Failure Modes**, đồng thời cho thấy rõ vì sao cần custom rule Semgrep (việc của ngày 18/10).

Bước tiếp theo nên làm là quét thêm `p/react`, `p/javascript`, `p/nodejsscan`, để xem bộ rule nào bắt được lỗi nào trước khi tự viết rule. Mình có thể chạy luôn nếu bạn muốn. Mình chưa commit gì.

## Prompt 4 — 16:19 15/10/2026

```text
Đối chiếu kết quả Semgrep với các lỗi thuộc phạm vi của mình trong bảng gộp EShop_Danh_sach_loi_gop_nhom.md: STT 23–26 (A05) và 59–62 (A10). Lập bảng gồm: STT | tên lỗi | Semgrep bắt được không (rule nào, file:dòng) | false negative / false positive. Ghi thêm các finding Semgrep báo ngoài phạm vi trên, nhưng tách riêng. Tự mở code trong eshop-sut để xác minh từng dòng, không được đoán. Lưu vào admin/weekly/W04/23120017/semgrep_triage.md.
```

**Claude:**

Mình đã xác minh xong từng dòng code (14 callback ở #61, luồng dữ liệu của #25 và #26, các hàng liên quan đến JWT), giờ ghi file triage.

**Claude:**

Trong phạm vi của bạn, Semgrep (`p/owasp-top-ten`) **không bắt được lỗi nào: 0/7 lỗ hổng, cả 7 đều là false negative.** Hàng #62 không tính là bỏ sót vì bảng gộp chưa coi đó là lỗ hổng. Cả 3 finding Semgrep báo đều đúng nhưng nằm ngoài phạm vi của bạn. Kết quả đã lưu ở [semgrep_triage.md](admin/weekly/W04/23120017/semgrep_triage.md).

Mình đã mở `eshop-sut` và đọc lại từng dòng được nêu, không dựa vào số dòng trong bảng gộp.

**Lỗi trong phạm vi**

| STT | Lỗi | Semgrep | Đánh giá |
|---|---|---|---|
| 23 | SQLi qua `search` (`server.js:144`, chạy ở 145) | Không báo | FN |
| 24 | DOM XSS qua từ khóa tìm kiếm (`Home.jsx:64`) | Không báo | FN |
| 25 | XSS qua `user.name` (`frontend-web/src/App.jsx:27`) | Không báo | FN |
| 26 | Stored XSS qua địa chỉ giao hàng (`server.js:301–303` → `frontend-admin/src/App.jsx:801–802`) | Không báo | FN |
| 59 | Lộ lỗi SQL (`server.js:149` → `Home.jsx:71`) | Không báo | FN |
| 60 | Import CSV không có transaction (`server.js:199–241`) | Không báo | FN, lỗi logic khó bắt bằng rule mẫu |
| 61 | Bỏ qua `err` trong callback | Không báo | FN, có 14 callback không đụng tới `err` |
| 62 | Sản phẩm không tồn tại trả `200 {}` (`server.js:161`) | Không báo | Không tính, hành vi có thật nhưng chưa phải lỗ hổng |

Ở #61, callback `server.js:390` dùng `result.usage_count` khi chưa kiểm `err`. Nếu truy vấn lỗi, handler sẽ ném `TypeError`. Chi tiết này có thể dùng làm PoC cho A10.

**Finding ngoài phạm vi (tách riêng trong file)**

Cả 3 finding cùng là rule `hardcoded-jwt-secret`, nằm ở `server.js:51`, `server.js:105` và `test_profile.js:4`. Cả 3 đều đúng, khớp với STT 20 trong bảng gộp, ngoài ra liên quan đến STT 50, 55 và 65. Semgrep báo ở chỗ dùng khóa, còn chỗ cần sửa là `server.js:9`, nơi khai báo khóa.

**Số dòng lệch so với bảng gộp**
- #26: bảng ghi `server.js:297`, nhưng đó chỉ là dòng khai báo route. Lệnh INSERT nằm ở dòng 301–303.

Mình ghi chú việc này trong file triage để Ngọc sửa khi gom báo cáo, chứ không sửa bảng gộp.

Lý do Semgrep bỏ sót mình mới chỉ ghi là giả thuyết: bộ rule có thể không có rule cho sqlite3, và rule `dangerouslySetInnerHTML` có thể chỉ nằm trong `p/react`. Để kiểm chứng, bước tiếp theo là quét lại bằng `p/react` và `p/nodejsscan`. Mình chưa commit gì.

## Prompt 5 — 16:22 15/10/2026

```text
Mục 2 của file khảo sát cá nhân 23120017_EShop_Vulnerability_List.md có các lệnh grep SAST thủ công. Chạy chúng trên eshop-sut/, bổ sung lệnh grep cho STT 61–62 (file của mình chưa có 2 lỗi này), rồi so với Semgrep: grep tìm được lỗi nào mà Semgrep bỏ sót, và ngược lại. Thêm kết quả vào cuối semgrep_triage.md.
```

**Claude:**

Lệnh grep đầu tiên chỉ bắt được 10/14 callback, vì `/err/` khớp nhầm với chữ `error:` ở dòng kế tiếp. Mình sửa lại để chỉ khớp đúng từ `err`:

**Claude:**

Ở mảng của bạn, **grep tìm được 6/7 lỗ hổng (5 đầy đủ, 1 một phần) trong khi Semgrep tìm được 0/7**. Chiều ngược lại, Semgrep chỉ hơn grep ở 1 chỗ, và chỗ đó nằm ngoài phạm vi của bạn. Kết quả đã được thêm thành mục 4 ở cuối [semgrep_triage.md](admin/weekly/W04/23120017/semgrep_triage.md).

**Chạy lệnh:** mình chạy 4 lệnh grep ở mục 2 của file khảo sát (G1–G4) trên `eshop-sut/`, và viết thêm 2 lệnh cho STT 61–62:
- **G5 (#61):** tìm callback `(err, x) => {` mà dòng kế tiếp không dùng `err`. Lệnh ra 14 dòng, khớp đúng danh sách mình đã kiểm tay ở mục 1.
- **G6 (#62):** tìm `status(200).json({})`. Lệnh ra `server.js:161`.

Bản G5 đầu tiên dùng `/err/` nên khớp nhầm chữ `error:` và chỉ ra 10/14. Mình đã sửa lại để chỉ khớp đúng từ `err`, và ghi chuyện này vào file như một ví dụ grep cho kết quả sai nếu viết lỏng tay.

**grep tìm được, Semgrep bỏ sót:**
- **#23 SQLi:** `server.js:144`
- **#24, #25, #26 XSS:** `Home.jsx:64`, `frontend-web/src/App.jsx:27`, `frontend-admin/src/App.jsx:801`
- **#59:** grep chỉ ra một nửa, là sink `Home.jsx:71`. Mục 2 không có lệnh nào cho phía server (`server.js:149`).
- **#61:** 14 callback bỏ qua `err`.
- **Ngoài phạm vi:** dòng khai báo khóa JWT `server.js:9` và so sánh mật khẩu plaintext `server.js:46`.

**Semgrep tìm được, grep bỏ sót:** chỉ có `test_profile.js:4`. Ở đó khóa JWT được viết thẳng dạng chuỗi chứ không qua tên biến `SECRET_KEY`, nên lệnh G3 không thấy.

**Cả hai đều không bắt được:** #60, import CSV không có rollback. Mục 2 không có lệnh grep cho lỗi này.

**#62:** G6 tìm được dòng code, nhưng đây vẫn không phải lỗ hổng xác nhận nên không tính là bỏ sót.

**Lưu ý khi đưa vào báo cáo:** grep thắng là vì lệnh được viết sau khi đã biết lỗi nằm ở đâu, nên grep là bằng chứng xác nhận chứ không phải cách tìm lỗi độc lập. Lệnh G2 cần biết trước câu SQL. Mình có thử thêm một lệnh tổng quát tìm mọi template string SQL có `${`, và nó cũng chỉ ra đúng dòng 144.

Mình chưa commit.

## Prompt 6 — 16:26 15/10/2026

```text
Xuất phiên chat này vào admin/weekly/W04/23120017_prompt_log.md, theo đúng định dạng file 23120061_prompt_log.md: tiêu đề file "Prompt Log — Trần Thanh An (23120017) — Tuần W04", mỗi prompt là một mục ## Prompt N — giờ ngày, ghi nguyên văn prompt mình gõ và phần trả lời dạng text của Claude, bỏ message hệ thống và nội dung tool. Transcript của phiên nằm trong file .jsonl mới nhất ở C:\Users\ASUS\.claude\projects\d--codeStudy-test-Homeworks-eshop-security-t09-group05\.
```

**Claude:**

Transcript mới nhất là `3a5a5af8…jsonl`, đúng với phiên này. File đích hiện đang trống (0 byte). Mình xem cấu trúc jsonl trước khi viết script trích xuất:

**Claude:**

Cờ `-I` làm Python bỏ qua `PYTHONIOENCODING`. Mình viết script ra scratchpad và đổi encoding của stdout ngay trong code:

**Claude:**

Transcript có đúng 6 prompt bạn gõ (ứng với các bản ghi `user` dạng text) và 13 đoạn text của Claude. Giờ mình viết script xuất file:

**Claude:**

Mình đã xuất xong file [23120017_prompt_log.md](admin/weekly/W04/23120017_prompt_log.md). Trước đó file này trống nên không mất nội dung gì.

**Nội dung file:**
- Tiêu đề "Prompt Log — Trần Thanh An (23120017) — Tuần W04" và đoạn mô tả giống file của Ngọc.
- 6 mục `## Prompt N — giờ ngày`, giờ đã đổi sang giờ Việt Nam, từ 15:56 đến 16:26 ngày 15/10/2026.
- Mỗi prompt được ghi nguyên văn trong khối ```` ```text ````, sau đó là các đoạn **Claude:** trả lời bằng text (tổng cộng 14 đoạn).
- Thẻ ngữ cảnh IDE (`ide_opened_file`), message hệ thống, lời gọi tool và kết quả tool đều đã bỏ. Mình đã grep kiểm tra lại và không còn sót.

**Cần lưu ý:**
- **Prompt 6 (chính prompt này) chưa đủ.** File chỉ có các câu ngắn mình viết giữa các bước, còn câu trả lời cuối cùng này chưa nằm trong transcript lúc chạy script. Muốn đủ thì chạy lại script ở đầu phiên sau, hoặc nhờ mình chạy lại khi phiên này đã kết thúc:
  ```
  python -I C:\Users\ASUS\AppData\Local\Temp\claude\d--codeStudy-test-Homeworks-eshop-security-t09-group05\3a5a5af8-348d-441d-94bd-86e41b2a5d0f\scratchpad\export_log.py <file .jsonl> admin/weekly/W04/23120017_prompt_log.md "Prompt Log — Trần Thanh An (23120017) — Tuần W04"
  ```
  Thư mục scratchpad có thể bị xóa sau phiên này. Nếu muốn giữ script thì nên chép nó vào `scripts/` của repo.
- Bên trong các câu trả lời có tiêu đề `##` riêng, ví dụ "## Vai trò". File của Ngọc cũng giữ nguyên kiểu này, nên mình không đổi.

Mình chưa commit.

## Prompt 7 — 16:28 15/10/2026

```text
Soạn admin/weekly/W04/23120017.md theo mẫu 23120061.md, gồm 3 mục AI usage / Công việc đã làm / Minh chứng, dựa trên những gì mình đã làm trong phiên này và commit [vuln] trước đó. Ở mục AI usage, ghi thêm một dòng: ngoài phiên này mình còn dùng Claude Code để đọc quy định nhóm và hướng dẫn thao tác git.
```

**Claude:**

Mình đã soạn xong [23120017.md](admin/weekly/W04/23120017.md) theo mẫu của Ngọc. File có dòng đầu ghi tuần và mảng phụ trách, sau đó là 3 mục:

- **AI usage:**
  - Ghi những việc AI đã làm trong phiên này.
  - Có dòng bạn yêu cầu: ngoài phiên này bạn còn dùng Claude Code để đọc quy định nhóm và hướng dẫn thao tác git.
  - Ghi cách bạn kiểm chứng: chạy lại `semgrep --version`, bắt AI xác minh từng file:dòng nên phát hiện số dòng #26 bị lệch, và lệnh grep #61 phải sửa vì bản đầu chỉ ra 10/14.
  - Ghi rõ phần giải thích vì sao Semgrep bỏ sót mới là giả thuyết.
- **Công việc đã làm:**
  - Commit `8249259` `[vuln]` (bài khảo sát cá nhân).
  - Cài Semgrep bằng Docker.
  - Quét với `p/owasp-top-ten`: 3 finding, đều đúng nhưng nằm ngoài phạm vi của bạn.
  - Triage: Semgrep bắt được 0/7 lỗ hổng trong phạm vi, không có false positive.
  - So sánh với grep: grep tìm được 6/7, Semgrep chỉ hơn grep ở `test_profile.js:4`.
  - Ghi rõ là các file tuần này **chưa commit**.
- **Minh chứng:** link repo, `semgrep_owasp.txt`/`.json`, `semgrep_triage.md` và thư mục ảnh.

Mình sửa thêm một lỗi của chính mình: trong `semgrep_triage.md` mình đã viết tên bạn là "Trần Thành An". Mình đã đổi thành "Trần Thanh An" cho khớp với tên trong prompt log.

Nếu muốn ghi vào mục Công việc đã làm cũng được: commit `[vuln]` dùng email `antranthanh2005@gmail.com`, khác với email tài khoản Claude của bạn.

Mình chưa commit gì.
