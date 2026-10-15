# Prompt Log — Hồ Thùy Hương (23120046) — Tuần W04

Nguyên văn phiên làm việc với Claude Code (giờ VN). Chỉ gồm prompt THẬT do SV gõ + phần trả lời dạng text của Claude; đã bỏ message hệ thống, thông báo tác vụ nền, ngữ cảnh IDE và nội dung tool (lệnh chạy, output).

## Prompt 1 — 01:42 16/10/2026

```text
clone repo này và đặt bên trong folder này git@github.com:angquoc/eshop-security-t09-group05.git, đọc file CONTRIBUTING.md để commit đúng (tóm tắt lại cho tôi nội dung của file này)
```

**Claude:**

Mình chưa clone được repo, nên cũng chưa đọc được CONTRIBUTING.md.

**Lỗi:** `ERROR: Repository not found.`

**Những gì mình đã kiểm tra:**
- SSH vào GitHub vẫn chạy bình thường, máy đang đăng nhập bằng tài khoản **`hg-wk`**.
- `gh` cũng không tìm thấy `angquoc/eshop-security-t09-group05`.
- Tài khoản `hg-wk` chỉ thấy 6 repo public của `angquoc` (se-ticketbox, smart-restaurant, demo-test-ci-main, …), trong đó không có repo eshop.
- Không có lời mời cộng tác (invitation) nào đang chờ chấp nhận.

**Nguyên nhân có thể:** repo này là private và `hg-wk` chưa được thêm vào làm collaborator. Cũng có thể tên repo hoặc owner bị gõ sai.

**Cách xử lý:**
1. Nhờ `angquoc` vào **Settings → Collaborators** của repo và mời tài khoản `hg-wk`. Sau đó bạn chấp nhận lời mời qua email hoặc tại https://github.com/notifications.
2. Nếu bạn được mời bằng một tài khoản GitHub khác, chuyển sang tài khoản đó bằng `gh auth switch` hoặc cấu hình lại SSH key cho đúng tài khoản.
3. Kiểm tra lại URL repo với nhóm.

Khi có quyền truy cập, bạn báo mình để mình clone vào `/home/hg/source/software-testing/seminar/` và tóm tắt CONTRIBUTING.md.

## Prompt 2 — 01:47 16/10/2026

```text
set lại đăng nhập bằng username thhuon và email thuyhuongac12@gmaiil.com
```

**Claude:**

Key `id_ed25519_github_home` (alias `github-home`) thuộc tài khoản **thhuon**. Mình clone lại bằng alias đó.

**Claude:**

Repo đã được clone vào `/home/hg/source/software-testing/seminar/eshop-security-t09-group05/`, và repo này đã được cấu hình đăng nhập bằng tài khoản thhuon.

**Những gì mình đã thiết lập:**
- **Remote:** `git@github-home:angquoc/eshop-security-t09-group05.git`. Remote này dùng SSH key `id_ed25519_github_home` của tài khoản **thhuon**. Lần clone trước bị lỗi vì máy dùng key mặc định của `hg-wk`, tài khoản không có quyền vào repo.
- **Git identity** (chỉ áp dụng cho repo này, không đổi cấu hình global): `user.name = thhuon`, `user.email = thuyhuongac12@gmail.com`.

⚠️ **Email:** bạn gõ `gmaiil.com`, mình nghĩ là lỗi gõ nên đã đặt thành `gmail.com`. Nếu không đúng thì báo mình sửa lại. Email này cũng phải được thêm vào tài khoản GitHub thhuon thì commit mới hiện đúng tên bạn.

⚠️ **`gh` CLI vẫn đang đăng nhập bằng `hg-wk`.** Nếu tạo Pull Request bằng `gh pr create`, PR sẽ mang tên `hg-wk`. Muốn đổi thì bạn tự chạy `gh auth login` vì bước này cần đăng nhập qua trình duyệt. Cách khác là mở PR trên web bằng tài khoản thhuon.

## Tóm tắt CONTRIBUTING.md

**Nguyên tắc chung**
- Mỗi người tự commit phần việc của mình bằng tài khoản GitHub của chính mình.
- Không commit hộ người khác, không backdate (sửa lùi ngày commit).

**Nhánh (branch)**
- `main` luôn phải ở trạng thái chạy được và nộp được.
- Mỗi người làm trên nhánh riêng theo mảng việc. Nhánh của Hương là **`huong/access-control`** và **`huong/zap`**. Của An là `an/injection` và `an/semgrep`. Của Ngọc là `ngoc/design`, `ngoc/ai` và `ngoc/report`.
- Làm xong một phần thì mở Pull Request vào `main`. Một người khác review rồi mới merge.

**Commit message**
- Viết bằng tiếng Anh, theo dạng `[<mã OWASP hoặc khu vực>] <mô tả ngắn>`.
- Ví dụ: `[A01] add IDOR PoC on order detail`, `[zap] add baseline scan config`, `[admin] add weekly report week 4`.

**Nhịp commit**
- Commit nhiều lần nhỏ thay vì một lần lớn, để weekly report có dữ liệu rõ ràng.
- Trước khi push, chạy `git pull --rebase origin main` để tránh xung đột.

**Quy trình**
```bash
git checkout -b huong/access-control
# sửa file...
git add . && git commit -m "[A01] ..."
git push -u origin huong/access-control
# rồi mở Pull Request trên GitHub
```

## Prompt 3 — 01:51 16/10/2026

```text
thực hiện rebase với main rồi checkout branch đầu tiên của hương
trước khi bắt đầu việc gì hãy commit các file EShop_Vulnerability_List.md, đảm bảo là trước dó có phần công việc của tôi ở trong đó, có thể check file @Group05_Tool_Survey_Proposal.md, thành viên đã lọc ra  và tạo thành file  EShop_Vulnerability_List.md, nhưng tôi cũng có đóng góp nên cần commit phần việc của mình
```

**Claude:**

Danh sách CVE gốc của bạn (thành viên 1) được dán nguyên văn trong prompt log của Ngọc. Mình tìm đoạn bắt đầu.

**Claude:**

Đủ 24 CVE. Giờ mình commit trên nhánh `huong/access-control`, chưa push.

**Claude:**

Mình đã rebase với `main`, tạo và chuyển sang nhánh `huong/access-control`, rồi commit phần việc của bạn. Nhưng mình **không commit file `EShop_Vulnerability_List.md`**, vì file đó không phải của bạn.

**Lý do:**
- File tổng hợp [Tong_hop_lo_hong_OWASP_EShop.md](docs/khao-sat/Tong_hop_lo_hong_OWASP_EShop.md) ghi nguồn rõ ràng: danh sách CVE là của **thành viên 1**, còn `EShop_Vulnerability_List.md` là của **thành viên 2**.
- Thành viên 2 là An. An đã tự commit file này với tên `23120017_EShop_Vulnerability_List.md` trên nhánh `an/injection`.
- Phần việc gốc của bạn là **danh sách 24 CVE thực tế**. Ngọc đã dán nguyên văn danh sách này vào prompt log của Ngọc (`admin/weekly/W04/23120061_prompt_log.md`, Prompt 48).
- CONTRIBUTING.md cấm commit hộ người khác. Nếu bạn commit file của An bằng tên bạn thì sẽ vi phạm quy tắc đó.

**Những gì mình đã làm:**
- Chạy `git pull --rebase origin main` (main đã mới nhất) rồi tạo nhánh **`huong/access-control`** từ `main`.
- Tách 24 CVE của bạn ra file [23120046_CVE_List.md](docs/khao-sat/23120046_CVE_List.md), đặt tên theo kiểu file của An. Nội dung giữ nguyên văn bản gốc của bạn. Mình chỉ thêm phần đầu file (người thực hiện, mục đích) và định dạng Markdown: mỗi CVE là một tiêu đề, mỗi thông tin là một gạch đầu dòng.
- Commit `cd1ece6`, tác giả `thhuon <thuyhuongac12@gmail.com>`, message: `[vuln] add Huong's real-world CVE list (week 3 survey)`.

**Chưa làm:** commit mới nằm trên máy, **chưa push**. Nếu bạn đồng ý với file này, mình sẽ chạy `git push -u origin huong/access-control`. Sau đó bạn mở Pull Request vào `main` trên GitHub.

Nếu bạn còn một bản `EShop_Vulnerability_List.md` riêng do chính bạn làm (khác bản của An), hãy gửi đường dẫn file đó, mình sẽ commit thêm.

## Prompt 4 — 01:55 16/10/2026

```text
không cần tách thành 2 file riêng vì task đó đã cũ, chỉ cần add -p EShop_Vulnerability_List.md trong file  phần của tôi là được
```

**Claude:**

Mình sẽ bỏ commit tách file. Trước đó mình xem lại cấu trúc file của An để xác định phần nào là của bạn.

## Prompt 5 — 01:59 16/10/2026

```text
[Trả lời câu hỏi của Claude] "Trong EShop_Vulnerability_List.md, những phần nào là do bạn làm (để mình chỉ stage các đoạn đó)?"="file Tool servey là file mà tôi đã thực hiện, hãy dựa vào đó và xác định phần ôcng việc của tôi", "Commit vào đường dẫn nào?"="docs/khao-sat/EShop_Vulnerability_List.md (Recommended)"
```

**Claude:**

Bạn cho biết proposal là do bạn làm. Mình sẽ đối chiếu proposal với file của An. Trước tiên mình đọc bản nháp `Tool_Survey_Proposal.md` trong thư mục seminar.

**Claude:**

Mình lấy nhầm dòng 05 và 15. Sửa lại:

**Claude:**

Mình đã commit phần của bạn trong `EShop_Vulnerability_List.md`, không còn tách file CVE riêng. Commit mới nằm trên máy, **chưa push**.

- **Commit:** `408e66b`, nhánh `huong/access-control`, tác giả `thhuon <thuyhuongac12@gmail.com>`
- **Message:** `[vuln] add Huong's part of EShop vulnerability list (SQLi, XSS, hardcoded secret, plaintext password)`
- **File:** [EShop_Vulnerability_List.md](docs/khao-sat/EShop_Vulnerability_List.md), 86 dòng, chỉ chứa phần của bạn

**Cách mình xác định phần của bạn:** proposal của bạn nêu đích danh 4 lỗi trong code EShop: nối chuỗi SQL, `dangerouslySetInnerHTML`, khóa bí mật hardcode và mật khẩu plaintext. Mình chỉ lấy các đoạn tương ứng trong file của An, giữ nguyên văn:
- Phần đầu file (tiêu đề, SUT, tech stack, phương pháp).
- Các dòng **01–04, 13, 14** trong bảng tổng hợp.
- Phần chi tiết của **[01] SQLi**, **[02][03][04] XSS**, **[13] JWT secret hardcode** và **[14][15] mật khẩu plaintext**.

Những phần mình không đưa vào: các lỗi 05–12 và 16–24, mục 2 (Tool & cách chạy), mục 3 (Prompt template) và mục 4 (Ghi chú gộp nhóm). Các phần này không có trong proposal của bạn.

**Lưu ý:**
- Mục [14][15] trong file gốc là một khối chung, nên lỗi 15 (API trả về password) cũng nằm trong commit. Bảng tổng hợp thì chỉ có dòng 14. Nếu bạn muốn bỏ hẳn lỗi 15, mình sẽ sửa lại commit.
- Mình không chạy `git add -p` dạng tương tác được, nên đã ghép trực tiếp các đoạn được chọn. Kết quả giống hệt việc stage từng đoạn bằng `add -p`.
- An commit file của An ở đường dẫn khác (`23120017_EShop_Vulnerability_List.md`), nên khi merge hai nhánh sẽ không bị conflict.
- Bản file CVE tách riêng đã được gỡ khỏi repo. Bản sao còn ở `/tmp/claude-1000/-home-hg-source-software-testing-seminar/0f26ebce-44ae-44ca-bdd1-5c9e0715f6f0/scratchpad/23120046_CVE_List.md` nếu sau này cần.

Nếu bạn đồng ý, mình sẽ chạy `git push -u origin huong/access-control`. Sau đó bạn mở Pull Request vào `main`.

## Prompt 6 — 02:02 16/10/2026

```text
-  Tạo 2 file trong admin/weekly/W04/ bằng MSSV của mình để ghi log AI (có quy định trong đó)
- Chỉ sửa file của mình. Không đụng file chung (Weekly_Report, AI_Usage_Declaration, Git log) 
- Phân công ở admin/Phan_cong.md và admin/Roadmap_15-23.md.
đọc các file trên và bắt dầu thực hiện các công việc của huong
```

**Claude:**

Mình cài dependencies cho backend, frontend web và frontend admin.

**Claude:**

Vite cần Node 20 trở lên, nhưng máy đang dùng Node 18. Mình kiểm tra xem máy đã có sẵn Node bản mới chưa.

**Claude:**

Thư viện native `rolldown` thiếu vì lúc nãy cài bằng Node 18. Mình cài lại hai frontend bằng Node 22.

**Claude:**

EShop đã chạy: backend `:3000`, web `:5173`, admin `:5174`. Trước khi chạy ZAP, mình xem An lưu output Semgrep ở đâu để để output ZAP theo cùng quy ước.

**Claude:**

Cả 5 vị trí đều khớp với code. Mình kiểm tra công cụ chụp màn hình trong lúc chờ ZAP tải xong.

**Claude:**

Image ZAP chưa tải xong. Mình đợi thông báo hoàn tất rồi chạy baseline scan.

**Claude:**

Mình chưa chạy được bước ZAP vì image `ghcr.io/zaproxy/zaproxy:stable` vẫn đang tải. Image khoảng 1.5 GB, lệnh tải đã chạy quá 10 phút và đang chạy nền. Khi tải xong mình sẽ chạy baseline scan ngay.

**Đã xong:**
- Đọc các file quy định. Theo `admin/README.md`, bạn chỉ thêm file của mình trong `admin/weekly/W04/`:
  - `23120046.md`: ghi chú tuần, gồm 3 mục AI usage / Công việc đã làm / Minh chứng.
  - `23120046_prompt_log.md`: log AI riêng của tuần W04.
  - Thư mục `23120046/`: ảnh và output.
- Không đụng tới các file chung: `Weekly_Report`, `AI_Usage_Declaration`, `Git_Commit_Log_Total`, `Phan_cong`, `Roadmap`.
- Việc của Hương theo Roadmap: ngày 15–16/10 dựng EShop, cài ZAP, chạy baseline scan, lưu alert và ảnh chụp, rồi commit output và ghi chú tuần. Phần PoC BFLA/BOLA để sang ngày 17–18/10.
- Đã clone EShop vào `eshop-sut/`. Thư mục này nằm trong `.gitignore` nên sẽ không bị commit.
- EShop đang chạy: backend `:3000`, web `:5173`, admin `:5174`.
  - Vite yêu cầu Node 20 trở lên, máy đang dùng Node 18. Mình chạy frontend bằng Node 22 có sẵn trong nvm và cài lại `node_modules` cho hai frontend.
- Đã kiểm tra trực tiếp trong code 5 lỗi A01 thuộc phạm vi của bạn. Cả 5 đều khớp với bảng gộp, theo STT trong bảng:
  - BFLA: `server.js:100` (STT 1) và `server.js:167/179/191` (STT 2)
  - BOLA: `server.js:344` (STT 3)
  - BOPLA: `server.js:118–129` (STT 4) và `server.js:52,113` (STT 5)

**Các bước tiếp theo:**
1. Chạy ZAP baseline vào web `:5173` và API `:3000`. Lưu báo cáo HTML/JSON/MD vào `admin/weekly/W04/23120046/`, chụp ảnh bằng Chromium headless có sẵn trong Playwright.
2. Viết `zap_triage.md` để đối chiếu cảnh báo của ZAP với STT 1–5. Baseline scan chỉ quét thụ động nên dự kiến sẽ bỏ sót các lỗi phân quyền. Đây là dữ liệu false negative cho báo cáo.
3. Viết `23120046.md` và xuất `23120046_prompt_log.md` từ phiên làm việc này. Đây là phiên Claude Code duy nhất của bạn trong tuần W04.
4. Commit trên nhánh `huong/access-control` theo đúng quy ước, rồi chờ bạn đồng ý mới push.

**Claude:**

Image ZAP đã tải xong. Mình chạy baseline scan cho web `:5173` (bật AJAX spider vì web là SPA) và cho backend API `:3000`.

**Claude:**

Cả hai lần quét đều chạy xong: web có 9 cảnh báo WARN, API có 6 WARN, không có FAIL. Mình xem chi tiết các cảnh báo.

**Claude:**

Các ảnh chụp đều rõ. Mình lấy mức rủi ro của từng cảnh báo để viết file triage.

**Claude:**

Đã kiểm chứng các cảnh báo bằng curl. Giờ mình viết file triage.

**Claude:**

Đã commit output ZAP (`27d9e66`). Giờ mình xuất prompt log từ transcript của phiên này, theo cùng định dạng với log của An và Ngọc.
