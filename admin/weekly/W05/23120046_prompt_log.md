# Prompt Log — Hồ Thùy Hương (23120046) — Tuần W05

Nguyên văn các phiên làm việc với Claude Code (giờ VN, UTC+7), trích tự động từ transcript của Claude Code. Mỗi entry gồm giờ gửi / nhận, prompt nguyên văn và output nguyên văn; các dòng `Bash <mô tả>` là lệnh Claude đã chạy (chỉ giữ mô tả, không giữ output của lệnh).

## Prompt001 – Claude Code (claude-opus-5-5)

- **Prompt sent:** 12:43 23/10/2026
- **Output received:** 12:44 23/10/2026
- **Feature / step:** A01 / ZAP – status check against the assignment
- **Purpose:** Compare local work (committed and uncommitted) with admin/Phan_cong.md, Roadmap and the Lần 2 checklist
- **Prompt (verbatim):**

```text
hiện tại phần công việc được thực hiện trên local (cả phần được commit và chưa được commit) đang ở đâu so với phân công trong repo eshop-security-t09-group05
```

- **AI output (verbatim):**

```text
Bash List workspace and find the security repo
Bash Show git status, branches, log of the repo
Bash Fetch remotes and compare current branch with main
Bash Check unmerged local branches, stashes and Huong's commits
Bash Inspect PR refs and read the assignment doc on main
Đang đối chiếu Phan_cong.md với các nhánh local; tiếp theo đọc Roadmap và nội dung nhánh huong/zap.
Bash Read roadmap, untracked script and huong/zap diff stats
Bash Inspect A01 coverage in User_Guide and test merge with main
Bash Find remaining TODOs in Huong's sections
Bash Check activity/demo/admin contents on main
Bash Read the round-2 submission checklist
Bash View A01 steps 3-7 and A01 references
Bạn đang ở nhánh `huong/access-control`. Mình đã so phần việc trên máy với [admin/Phan_cong.md](admin/Phan_cong.md), [admin/Roadmap_15-23.md](admin/Roadmap_15-23.md) và [Checklist.md](admin/seminar/Lan2/Checklist.md) bản mới nhất trên `origin/main`. Kết luận chính: **phần lớn việc mảng A01 + ZAP đã làm xong nhưng chỉ nằm trên máy, chưa lên GitHub**.

## Việc đã commit và push (đã merge vào main qua PR #4)
- Danh sách lỗ hổng phần Hương (SQLi, XSS, hardcoded secret, plaintext password).
- Kết quả ZAP baseline cho web và API, phân loại A01, ảnh chụp màn hình.
- Ghi chú tuần W04 và prompt log W04.

Nhánh `huong/access-control` không có commit nào mới hơn main. Main trên GitHub đã có thêm 13 commit, nhưng nhánh này không cần cập nhật lại.

## Việc đã commit nhưng chỉ có trên máy: nhánh `huong/zap` (6 commit, nhánh này không có trên GitHub)
Đây là phần chính của mảng mình. Mình đã thử gộp vào `origin/main` thì **không bị xung đột**.

| Yêu cầu trong Phan_cong / Roadmap | Tình trạng |
| --- | --- |
| A01: BFLA, BOLA, BOPLA theo khung 7 bước | ✅ Đủ 7 bước trong User_Guide §4.5.2: là gì, 2 CVE, cách tìm thủ công, ZAP 0/5 → 5/5, 3 bài báo CORE A* (CCS'24, CCS'25, ICSE'23), PoC + bản sửa trước/sau, failure modes |
| ZAP nâng cao | ✅ `scripts/zap/`: plan Automation Framework, rule passive tự viết, `fix_a01.patch`, `run_a01.sh`, báo cáo before/after |
| Phần cài đặt EShop, ZAP, first test trong báo cáo | ✅ §2.1, §2.3, §3.2, §4.3 và 5 dòng Troubleshooting |
| Slide A01 (EN + VI) | ✅ |
| Record & Playback + Checkpoints | ✅ Làm bằng requestor job, kiểm tra `responseCode`. Bảng §4.1 vẫn còn nhãn `TODO` cần xóa |
| Data-driven (dùng ZAP Fuzzer quét id đơn hàng 1…50) | ⬜ Báo cáo mới ghi là "planned for the demo", **chưa chạy** |
| Burp | ⬜ Chưa có |

## Việc chưa commit
- `scripts/a01_authz_check.sh` (tạo lúc 12:40 hôm nay) **chưa viết xong**: file chỉ có 425 byte, dừng giữa dòng `pass=0; fail=`. File này chưa chạy được.

## Việc của bạn còn thiếu so với phân công
1. **Video demo**: theo phân công bạn chủ trì quay và ghép video 5–8 phút. Hiện chưa có `demo/Demo_Videos.md` và chưa có link video nào.
2. **Fuzzer data-driven**: phần này cần để đủ 3 mục bắt buộc (Record & Playback, Data-driven, Checkpoints).
3. **Ghi chú W05**: `admin/weekly/W05/` chưa có `23120046.md` và `23120046_prompt_log.md`. Ngọc cần hai file này để gộp AI Usage Declaration cho Lần 2.
4. **Thẻ A01 cho Activity Worksheet**: chưa góp. Phần này do Ngọc chủ trì, mỗi người góp thẻ từ mảng của mình.
5. **Bảng Failure Modes chung §5**: vẫn toàn `TODO`. Có thể lấy từ 4 failure modes A01 bạn đã viết.

## Việc cần làm gấp
Hạn nộp Lần 2 là **00h 24/10, tức tối nay**. Việc quan trọng nhất là **push `huong/zap` và mở PR vào main**. Khi chưa push, Ngọc không thấy phần báo cáo, slide và scripts A01 để gộp, dù những phần này đã làm xong. Với `a01_authz_check.sh`, bạn có thể viết cho xong rồi commit riêng, hoặc bỏ đi nếu `run_a01.sh` đã thay được nó.

Bạn có muốn mình push `huong/zap` và mở PR luôn không?
```

- **Used in:** not used in a file (status check; the gaps found led to Prompt002)

---

## Prompt002 – Claude Code (claude-opus-5-5)

- **Prompt sent:** 12:53 23/10/2026
- **Output received:** 12:57 23/10/2026
- **Feature / step:** A01 / ZAP – Data-driven (BOLA order enumeration)
- **Purpose:** Finish the missing ZAP part (data-driven) and commit it to huong/zap
- **Prompt (verbatim):**

```text
hoàn thiện phần zap và commit các thay đổi lên nhánh hương-zap
```

- **AI output (verbatim):**

```text
Bash Read commit-related memory notes
Mình chuyển sang nhánh `huong/zap` và xem các script ZAP hiện có.
Bash Switch to huong/zap and read ZAP scripts
Bash Inspect SUT seed data, order routes and runtime state
Bash Read order routes and user seed
Backend chưa chạy. Mình sẽ đọc phần §4.1/§4.3 của báo cáo và slide trước khi thiết kế bước data-driven.
Bash Read report advanced-usage sections and data-driven mentions
Bash Check ZAP rows in slides and previous run log
Bash Check node version, patch header and SUT repo state
Bash Start EShop backend on port 3000
Giờ viết file dữ liệu và thêm job data-driven vào plan.
Write /home/hg/source/software-testing/seminar/eshop-security-t09-group05/scripts/zap/a01_bola_orders.csv
Edit /home/hg/source/software-testing/seminar/eshop-security-t09-group05/scripts/zap/a01_access_control.yaml
Edit /home/hg/source/software-testing/seminar/eshop-security-t09-group05/scripts/zap/run_a01.sh
Edit /home/hg/source/software-testing/seminar/eshop-security-t09-group05/scripts/zap/run_a01.sh
Edit /home/hg/source/software-testing/seminar/eshop-security-t09-group05/scripts/zap/run_a01.sh
Chạy lại bản "before" với EShop chưa sửa:
Bash Run the ZAP A01 plan against the unpatched backend
Bash Stop backend and apply the A01 fix patch to the SUT
Bash Apply the A01 fix patch to the SUT
Bash Start patched EShop backend
Bash Run the ZAP A01 plan against the patched backend
Bản "after": 0/10 sai lệch, 2 đơn của chính user vẫn trả 200, tức bản sửa không chặn nhầm. Giờ trả EShop về bản gốc.
Bash Revert fix patch, stop backend, check report alerts
EShop đã về bản gốc. Kiểm tra log không lộ JWT, rồi commit phần script và kết quả chạy thành hai commit riêng.
Bash Check for leaked JWTs and commit scripts and outputs
Giờ cập nhật báo cáo (§4.1, §4.3, §4.5.2):
Bash Find report lines mentioning the old plan behaviour
Edit /home/hg/source/software-testing/seminar/eshop-security-t09-group05/report/User_Guide.md
Edit /home/hg/source/software-testing/seminar/eshop-security-t09-group05/report/User_Guide.md
Edit /home/hg/source/software-testing/seminar/eshop-security-t09-group05/report/User_Guide.md
Edit /home/hg/source/software-testing/seminar/eshop-security-t09-group05/report/User_Guide.md
Bash Mark CSV excerpt as text and find slide rows to update
Bash Read A01 and summary slides
Bash Find VI A01 slide PoC line
Commit báo cáo trước, rồi sửa slide và commit riêng:
Bash Commit report, update A01 slides and commit them
Phần ZAP còn thiếu duy nhất bước **Data-driven**, giờ đã làm xong, đã chạy thật trên EShop và commit lên nhánh `huong/zap` thành 4 commit. Mình **chưa push**.

## Kết quả chạy
Mỗi dòng trong file CSV là một request `GET /api/orders/{id}` dùng token của user thường, kèm mã phản hồi mong đợi. Thêm một dòng vào CSV là có thêm một test, không cần sửa plan.

| 10 dòng trong CSV | Mong đợi | Trước khi sửa | Sau `fix_a01.patch` |
| --- | --- | --- | --- |
| 4 đơn của admin | 404 | **200 cả 4**: đọc được đơn của người khác | 404 |
| 2 đơn của chính user (đối chứng dương) | 200 | 200 | 200, tức bản sửa không chặn nhầm chủ đơn |
| 4 mã đơn không tồn tại | 404 | 404 | 404 |

Tổng kết do script in ra: trước khi sửa `10 rows, 4 checkpoint mismatches`, sau khi sửa `0 mismatches`. Bản sau khi sửa báo `Automation plan succeeded!`, mọi checkpoint STT 1–5 đều đạt.

## Các commit
1. `bc7cb57` **[zap]** thêm [a01_bola_orders.csv](scripts/zap/a01_bola_orders.csv) và job `a01-bola-data-driven` trong [a01_access_control.yaml](scripts/zap/a01_access_control.yaml). [run_a01.sh](scripts/zap/run_a01.sh) giờ đặt đơn theo CSV (dừng lại nếu mã đơn không khớp), sinh request từ CSV và in tổng kết.
2. `ccfe76f` **[zap]** chạy lại bản before/after và lưu vào `scripts/zap/out/`. Mình đã kiểm tra: log không chứa JWT.
3. `12dec14` **[report]** cập nhật User_Guide: xóa các nhãn `TODO` ở dòng của bạn trong bảng §4.1, viết lại mục 3 của §4.3 (cách làm, bảng kết quả, cách demo bằng Fuzzer trên giao diện), và thêm một dòng data-driven vào bảng PoC ở §4.5.2.
4. `16a337d` **[slides]** thêm kết quả data-driven vào slide A01, cả bản EN và VI.

Lúc chạy bản "after", mình áp patch tạm vào `eshop-sut` rồi gỡ lại sau đó. EShop đã về bản gốc và backend đã tắt.

## Những phần mình không đụng tới
- **`scripts/a01_authz_check.sh`**: mình để nguyên, không commit. File chưa viết xong và là script curl (cách tìm thủ công), không phải ZAP.
- **Burp**: chưa có. Phần ZAP đã đủ cả 3 mục bắt buộc (Record & Playback, Data-driven, Checkpoints).
- **Slide 11 "Who found what"** và **§5 Failure Modes**: đây là phần chung `TODO(all)` do Ngọc gộp.
- **Ảnh minh họa**: `report/img/a01/01_zap_a01_checkpoints.png` vẫn là ảnh của lần chạy cũ, chưa có phần data-driven. Bằng chứng mới hiện nằm trong file log `out/*/zap_a01_run.txt`.

Hạn nộp là tối nay. Bạn có muốn mình push `huong/zap` và mở PR vào `main` không?
```

- **Used in:** scripts/zap/a01_bola_orders.csv, scripts/zap/a01_access_control.yaml, scripts/zap/run_a01.sh, scripts/zap/out/before/ and out/after/, report/User_Guide.md §4.1, §4.3, §4.5.2, slides/Seminar_Slides.md + Seminar_Slides_vi.md (A01 slide)

---

## Prompt003 – Claude Code (claude-opus-5-5)

- **Prompt sent:** 13:01 23/10/2026
- **Output received:** 13:02 23/10/2026
- **Feature / step:** Git – push blocked on huong/zap
- **Purpose:** Fix the diverged branch that blocked pushing huong/zap
- **Prompt (verbatim):**

```text
hiện tại repo eshop bị dính diverge, hãy chuyển sang branch huọng zap và xử lý các vấn đề block việc push, còn lại tôi sẽ tự push
```

- **AI output (verbatim):**

````text
Bash Fetch and show branch tracking and divergence
Bash Inspect push config, upstream and merge status with main
Bash Remove wrong upstream, set merge base, dry-run push
Mình đã gỡ được lỗi chặn push. Bạn đang ở nhánh `huong/zap`.

**Nguyên nhân:** nhánh `huong/zap` đang theo dõi nhầm `origin/ngoc/report`, là nhánh của Ngọc. Vì vậy git báo "ahead 10, behind 27" dù thật ra không có gì xung đột. Nếu push theo upstream này, `git push` sẽ bị từ chối. Còn nếu ép push thì sẽ ghi đè lên nhánh của Ngọc.

**Mình đã sửa hai chỗ:**
- Bỏ upstream sai (`git branch --unset-upstream`). Giờ `git status` chỉ còn hiện `## huong/zap`, không còn báo diverge.
- Đổi `vscode-merge-base` của nhánh sang `origin/main`, nên VS Code sẽ so sánh nhánh với `main`.

**Kết quả kiểm tra:**
- Gộp `huong/zap` vào `origin/main` không bị xung đột. Gộp với `origin/ngoc/report` cũng không bị xung đột.
- Mình đã chạy `git push --dry-run`: kết quả là sẽ tạo nhánh mới `huong/zap` trên GitHub, không đụng nhánh của ai khác.

Mình không rebase hay merge thêm gì, nên lịch sử 10 commit vẫn giữ nguyên.

Để push, bạn chạy:

```bash
git push -u origin huong/zap
```

Hoặc bấm **Publish Branch** trong VS Code. Sau đó bạn mở PR từ `huong/zap` vào `main`.

File `scripts/a01_authz_check.sh` vẫn chưa được commit nên sẽ không bị push lên.
````

- **Used in:** git config of huong/zap (wrong upstream origin/ngoc/report removed); no file changed

---

## Prompt004 – Claude Code (claude-opus-5-5)

- **Prompt sent:** 13:08 23/10/2026
- **Output received:** 13:09 23/10/2026
- **Feature / step:** Demo video – readiness check
- **Purpose:** Check that my part is complete before recording and which members' work blocks the group video
- **Prompt (verbatim):**

```text
check lại một lần nữa để đảm bảo phần công việc của tôi trước khi quay video đã hoàn thành, hãy cho tôi biết nếu còn việc nào chưa được hoàn thành
tôi cần phần công việc của thành viên nào cần được hoàn thành để có thể bắt đầu thực hiện video
```

- **AI output (verbatim):**

```text
Mình fetch lại remote, rồi đối chiếu yêu cầu về video với trạng thái phần việc của từng người.
Bash Fetch remotes, show latest per branch, grep video requirements
Bash List PRs, video plans, and T09 brief demo requirements
Bash List TODOs in User_Guide on each branch and An's commits
Bash Check other members' branch contents and PR #5
Bash Check for ZAP desktop install and W05 notes
Phần A01 + ZAP của bạn đã đủ để quay. Riêng chữ "Record" trong Record & Playback thì nên quay thêm cảnh ghi request qua proxy (mục 1 bên dưới). Đoạn video của bạn có thể quay ngay. Còn video chung của nhóm thì đang bị chặn chủ yếu bởi phần của **An**.

## Phần của bạn đã xong (đã push lên `origin/huong/zap`)
- **3 kịch bản demo ZAP theo yêu cầu môn:**
  - Cài đặt: Docker, §2.3.
  - Chức năng cơ bản: baseline scan, §3.2.
  - Luồng phức tạp: Automation Framework, §4.3.
- **Record & Playback, Data-driven, Checkpoints:** đủ cả 3. Data-driven đã chạy before/after, đối chứng dương đạt.
- **Rule tự viết:** `password_in_response.js`.
- **A01 đủ khung 7 bước:** CVE, 3 bài báo CORE A*, PoC, bản sửa before/after, failure modes.
- **Slide A01** (EN + VI) và các dòng Troubleshooting.
- Trên nhánh không còn dòng `TODO(Hương)` nào.

## Việc của bạn chưa xong
1. **Thiếu ZAP Desktop trên máy.** Máy chỉ có image Docker (chạy dòng lệnh). Plan A01 được viết tay trong YAML, không phải ghi lại qua proxy. Vì vậy video nên có cảnh dùng *Manual Explore* duyệt EShop → request hiện trong History → phát lại hoặc đưa vào Fuzzer, thì "Record" mới thuyết phục. §2.3 và §4.3 của báo cáo cũng đã ghi là dùng Desktop khi demo. Cần cài bản Desktop (máy đã có Java 17).
2. **Chưa có kịch bản quay và `demo/Demo_Videos.md`.** Bạn chủ trì video, nhưng chưa có thứ tự cảnh, thời lượng cho từng người, và file link + tóm tắt theo mẫu "Tên, Link, Thời lượng, Tóm tắt".
3. **Chưa mở PR `huong/zap` → `main`.** Nhánh đã push nhưng chưa có PR. Ngọc cần PR này để gộp báo cáo và slide.
4. **`scripts/a01_authz_check.sh` vẫn dở dang** (chưa commit). Bạn có hai lựa chọn: hoàn thiện để dùng cho cảnh "tìm lỗi thủ công", hoặc bỏ đi vì §4.5.2 đã có sẵn lệnh curl.
5. **Việc phụ, không chặn việc quay:**
   - Ảnh `report/img/a01/01_zap_a01_checkpoints.png` là của lần chạy cũ, chưa có phần data-driven.
   - Thiếu ghi chú W05 + prompt log (`admin/weekly/W05/23120046*.md`). Ngọc cần hai file này để gộp AI Usage Declaration cho Lần 2.

## Phần của thành viên khác cần xong trước khi làm video chung
Theo đề T09, video phải có **1 tính năng của tool truyền thống + 1 tính năng AI**, và **≥ 2 PoC (SQLi + XSS) có so sánh bản sửa của AI với bản sửa thật**.

| Thành viên | Trạng thái | Có chặn video không? |
| --- | --- | --- |
| **An** (Semgrep, A05/A10) | Không có commit nào từ 15/10, chỉ có lần scan W04. Lần scan mở rộng 13 ruleset trên `main` là do Ngọc làm. Còn trống: cài đặt và scan đầu tiên (§2.2, §3.1), custom rule (§4.2), **PoC SQLi + XSS + bản sửa** (§4.5.1), A10 | **Có, chặn nặng nhất.** Thiếu toàn bộ đoạn SAST và 2 PoC bắt buộc |
| **Ngọc** (AI, điều phối) | PR #5 `ngoc/ai` đang mở, có thể merge: prompt template + so sánh 6 lần triage bằng các AI. Activity Worksheet đã có trên `ngoc/report` | **Một phần.** Đoạn AI triage quay được ngay. Riêng "bản sửa của AI so với bản sửa thật" (§4.4) phải chờ PoC của An |

**Thứ tự đề xuất:**
1. Bạn cài ZAP Desktop rồi quay ngay đoạn A01/ZAP.
2. An xong PoC SQLi/XSS và đoạn Semgrep.
3. Ngọc chạy phần so sánh bản sửa của AI với bản sửa thật trên 2 PoC đó, rồi quay đoạn AI.
4. Bạn ghép video, đăng YouTube, điền `demo/Demo_Videos.md`. Ngọc gắn link video vào slide.

Hạn Lần 2 là nửa đêm nay, nên cần nhắn An ngay về PoC SQLi + XSS.

Bạn có muốn mình soạn kịch bản quay đoạn A01/ZAP (cảnh, lệnh, lời thuyết minh EN) và khung `demo/Demo_Videos.md` không?
```

- **Used in:** not used in a file (to-do list for me, An and Ngọc)

---

## Prompt005 – Claude Code (claude-opus-5-5)

- **Prompt sent:** 13:13 23/10/2026
- **Output received:** 13:16 23/10/2026
- **Feature / step:** A01 / ZAP – PR, rebase on main, local demo test
- **Purpose:** Draft the PR title/description, rebase huong/zap on main, list what to test on my machine before recording
- **Prompt (verbatim):**

```text
- gợi ý pr title và description cho pr từ branch huong-zap của tôi, có thể xem các quy định trong repo này về pr để thực hiện theo đúng yêu cầu đó
- rebase nhánh zap của tôi với nhánh main và chú ý đồng bộ giữa remote và local
- hướng dẫn tôi thực hiện phần cần demo trên máy, trước hết tôi cần demo những gì (đây chỉ là để tôi test trước khi quay video, chưa quay vid thật nên hiện tại chưa cần có kịch bản video)
```

- **AI output (verbatim):**

````text
Bash Read contributing rules and past PR titles/bodies
Bash Check sync and branch shape before rebase
Bash Show authors and patch-equivalence vs main
Bash Back up branch and rebase huong/zap onto origin/main
Rebase xong, không có xung đột. Mình kiểm tra lại: nội dung sau rebase phải giống hệt kết quả gộp nhánh cũ vào `main`.
Bash Verify rebased tree equals merge result
Bash Dry-run force-with-lease push and list PR files
Bash Check conflicts with other open branches
Bash Compare Huong's prompt-template edit with ngoc/ai version
AskUserQuestion
Bash Drop the prompt-template commit and recheck conflicts
Bash Read setup and baseline sections, check Node versions
Mình đã rebase `huong/zap` lên `main`, chưa push. PR title/description và hướng dẫn chạy thử demo ở bên dưới.

## 1. PR title và description
Theo quy định của repo ([CONTRIBUTING.md](CONTRIBUTING.md)): mở PR từ `huong/zap` vào `main`, tiêu đề dạng `[khu vực] mô tả` viết bằng tiếng Anh, và một thành viên khác xem rồi merge. Phần thân PR theo mẫu của PR #1 và #2: mục `## What` cộng một mục ghi chú cho người review.

**Title:**
```
[zap] A01 access-control automation with ZAP: checkpoints, data-driven BOLA, custom rule and fix
```

**Description:**
```markdown
## What
- `scripts/zap/`: ZAP Automation Framework plan for A01 (BFLA, BOLA, BOPLA), run by `run_a01.sh` (reseeds the DB before and after).
  - Record & Playback + Checkpoints: `requestor` job replays 7 requests, each with the `responseCode` a secure server must return.
  - Data-driven: second `requestor` job generated from `a01_bola_orders.csv` (one `GET /api/orders/{id}` per row).
  - Custom passive rule `password_in_response.js` (High alert when a JSON response contains `password`).
  - `fix_a01.patch` + reports of both runs in `out/before/` and `out/after/` (JWTs redacted).
- `report/User_Guide.md`: §2.1 EShop setup, §2.3 ZAP install, §3.2 baseline scan, §4.3 advanced ZAP, §4.5.2 A01 (full 7-step frame: CVE, manual detection, tools, 3 CORE A* papers, PoC + fix, failure modes), ZAP rows of §4.1 and §6, A01 references in §7.
- `slides/`: A01 slide (EN + VI).

## Results
| | Before fix | After `fix_a01.patch` |
| --- | --- | --- |
| Checkpoints STT 1–4 | 6 mismatches (200 instead of 401/403/404/400) | all pass |
| Data-driven BOLA (10 rows) | 4 mismatches: other customers' orders readable | 0 mismatches, own orders still 200 |
| Custom rule STT 5 | High alert: `password` in response | no alert |
| ZAP baseline | 0 / 5 A01 issues found | (not used for A01) |

## How to check
Backend running on :3000, then `scripts/zap/run_a01.sh` (needs Docker). The DB is reseeded before and after.

## For Ngọc
- No `TODO(Hương)` left. The `TODO(all)` lines in §4.1, §5, §6, §7 are kept for An's and your rows.
- Rebased on `main`. Merges cleanly with `ngoc/ai` (PR #5) and `ngoc/report`; this PR does not touch `scripts/ai_prompt_template.md`.
```

## 2. Rebase và đồng bộ local/remote
- Nhánh đã rebase lên `origin/main` và có lịch sử thẳng. Còn 8 commit, đều của bạn, giữ nguyên ngày viết (author date). Commit merge cũ với `ngoc/ai` đã bị bỏ vì `main` đã có nội dung đó.
- Commit `[ai] confirm ZAP JSON field names…` đã bị bỏ như bạn chọn.
- Mình đã kiểm tra: nội dung code sau rebase trùng khớp từng byte với kết quả gộp nhánh cũ vào `main`, chỉ khác ở file template vừa bỏ.
- Nhánh dự phòng `backup/huong-zap-before-rebase` vẫn giữ trạng thái cũ, chỉ có trên máy.

Vì lịch sử đã đổi, local giờ "ahead 33, behind 10" so với `origin/huong/zap`. Push bằng lệnh sau (mình đã chạy thử dry-run):
```bash
git push --force-with-lease=huong/zap:16a337d origin huong/zap
```
⚠️ **Đừng bấm Pull hay Sync trong VS Code trước khi push.** Làm vậy sẽ gộp lịch sử cũ quay lại nhánh. Sau khi push xong và kiểm tra ổn, bạn xóa nhánh dự phòng bằng `git branch -D backup/huong-zap-before-rebase`.

## 3. Những gì cần chạy thử trên máy (theo thứ tự)
Bạn cần chạy thử 3 kịch bản demo của ZAP theo yêu cầu môn (cài đặt, chức năng cơ bản, luồng phức tạp), cộng 3 phần Record & Playback, Data-driven, Checkpoints. Mỗi bước dưới đây chỉ cần chạy được và ra đúng kết quả mong đợi.

**Bước 0. Dựng EShop** (3 terminal, chạy trong `eshop-sut/`):
```bash
cd backend && node database.js && node server.js                 # :3000
cd frontend-web && nvm use 22 && npm run dev                     # :5173
cd frontend-admin && nvm use 22 && npm run dev                   # :5174
```
→ Đăng nhập được `test@eshop.com / Test1234!` trên web và `admin@eshop.com / Admin123!` trên trang admin.

**Bước 1. Cài đặt** (kịch bản 1):
- `docker pull ghcr.io/zaproxy/zaproxy:stable` rồi chạy `docker run --rm ghcr.io/zaproxy/zaproxy:stable zap.sh -cmd -version` → ra `2.17.0`.
- **Cài ZAP Desktop**, máy chưa có. Ví dụ: `sudo snap install zaproxy --classic`, hoặc tải bản Linux từ zaproxy.org (máy đã có Java 17).

**Bước 2. Baseline scan** (kịch bản 2): chạy 2 lệnh ở §3.2 của User_Guide.
→ Web ra khoảng 9 WARN, API khoảng 6 WARN, và **0 lỗi A01**. Đây là ví dụ cho failure mode "baseline cho cảm giác an toàn giả".

**Bước 3. Tìm lỗi thủ công** (1 lệnh curl là đủ):
```bash
TOKEN=$(curl -s -X POST localhost:3000/api/login -H 'Content-Type: application/json' \
  -d '{"email":"test@eshop.com","password":"Test1234!"}' | python3 -c 'import json,sys;print(json.load(sys.stdin)["token"])')
curl -s -o /dev/null -w '%{http_code}\n' localhost:3000/api/admin/users -H "Authorization: Bearer $TOKEN"   # → 200 (đáng lẽ 403)
```

**Bước 4. Automation Framework trước khi sửa** (kịch bản 3, thể hiện cả Record & Playback, Checkpoints, Data-driven): chạy `scripts/zap/run_a01.sh eshop-sut /tmp/zap_before`.
→ 6 dòng `Expected … Received : 200`, `data-driven BOLA: 10 rows, 4 checkpoint mismatches`, `role = admin`.
→ Mở `/tmp/zap_before/zap_a01_report.html`: có alert **High "Password field exposed…"**.
→ Nên dùng thư mục output trong `/tmp` khi chạy thử, để không ghi đè file `out/` đã commit.

**Bước 5. Sửa lỗi rồi chạy lại:**
```bash
git -C eshop-sut apply ../scripts/zap/fix_a01.patch    # rồi restart backend
scripts/zap/run_a01.sh eshop-sut /tmp/zap_after        # → "Automation plan succeeded!", 0 mismatches, role = user
git -C eshop-sut apply -R ../scripts/zap/fix_a01.patch  # trả EShop về bản lỗi, restart backend
```

**Bước 6. Thao tác trên giao diện ZAP Desktop** (phần "Record" cần có cảnh thật):
- *Quick Start → Manual Explore* → mở `http://localhost:5173`, đăng nhập bằng tài khoản test, xem sản phẩm, đặt 1 đơn → các request hiện trong tab **History** (đây là phần Record).
- Chuột phải một request `GET /api/admin/users` (lấy từ trang admin) → **Open in Requester** → đổi token sang token của user → Send → **200** (đây là phần Playback).
- Chuột phải `GET /api/orders/1` → **Fuzz…** → chọn số id → payload *Numberzz* 1…10 → xem kiểu 200/404 (đây là bản Data-driven chạy trên giao diện).

Bước 6 là phần chưa ai chạy thử trên máy này, nên dễ vướng nhất. Bạn nên thử bước này trước.
````

- **Used in:** PR description huong/zap → main; huong/zap rebased on main (commit editing scripts/ai_prompt_template.md dropped to avoid a conflict with PR #5); demo test steps not saved in a file

---
