# Prompt Log: Nguyễn Thị Ánh Ngọc (23120061)

Gộp 7 phiên làm việc với Claude Code (giờ VN), nhóm theo phiên. Chỉ gồm prompt THẬT do SV gõ + phần trả lời dạng text của Claude; đã bỏ message hệ thống, marker ngắt, ngữ cảnh IDE và nội dung tool.

## Phiên 1: 21:24 22/10/2026 → 21:24 22/10/2026  (session `e7be2706`)

### Prompt 1.1 (21:24 22/10/2026)

```text
Bây giờ chúng ta sẽ làm để nộp cho deadline vào 00h 24/10/2026 về 99%. Phần của chúng ta chính là Ngọc. Bây giờ tôi nên mở session mới hay tiếp tục ở đây?
```

**Claude:**

Khuyên bạn **mở session mới**. Lý do:

1. **Session này đã rất dài** (đã bị nén/tóm tắt một lần), nặng ngữ cảnh weekly W04 — việc đó xong rồi. Session mới sẽ nhẹ và nhanh hơn.
2. **Không mất gì khi mở mới:** toàn bộ bối cảnh đã nằm trong **bộ nhớ** (`MEMORY.md` + các file memory) + trong repo → session mới đọc là tiếp tục liền mạch.
3. **AI prompt log sạch hơn:** phần việc 99% seminar sẽ là log của (các) session mới, dễ tách và khai báo đúng giai đoạn — thay vì lẫn với log tuần W04.
4. W04 là **mốc ngắt tự nhiên** (đã chốt/commit xong).

Trước khi bạn chuyển, để tôi **cập nhật memory** để session mới nắm ngay trạng thái + việc tiếp theo. Tôi xem lại memory + roadmap rồi cập nhật:

**Claude:**

Memory + roadmap đã khá đầy đủ cho giai đoạn seminar. Tôi chỉ cập nhật **mốc deadline chính xác (00h 24/10, ~99%)** và thêm **một dòng trạng thái** để session mới nắm ngay việc còn lại của Ngọc:

**Claude:**

Đã cập nhật memory (deadline **00h 24/10, ~99%** + dòng trạng thái việc còn lại của Ngọc). Giờ bạn **mở session mới** là tiếp tục được ngay.

**Khi mở session mới:**
- Nó tự nạp `MEMORY.md` → biết luôn: chủ đề T09, Nhóm A, phân công, công cụ, khung 7 bước, rubric, deadline 00h 24/10, và phần Ngọc còn phải làm.
- Câu mở đầu gợi ý: *"Tiếp tục phần seminar 99% của Ngọc (A06/A09/SSRF + User_Guide + slide + Activity Worksheet). Đọc `admin/Roadmap_15-23.md` và `admin/Phan_cong.md` trước."*

**Vài thứ nên chốt trước khi rời session này:**
1. **Chạy bộ lệnh commit W04 + push** (nếu bạn chưa chạy) — để repo có bản weekly đã sửa.
2. **Gửi `Group05-04.zip` riêng cho An/Hương** như bạn định.
3. Nhớ: prompt log của **session mới** sẽ là log để khai báo AI cho giai đoạn seminar (tách khỏi log W04 của session này) — đúng như lý do nên mở session mới.

Tóm tắt phần Ngọc sẽ làm ở session mới (từ roadmap): viết A06/A09/SSRF theo khung 7 bước · hoàn thiện `report/User_Guide.md` (EN, ≥6 mục + Failure Modes) · `slides/Seminar_Slides.md` + `_vi.md` (≤15) · Activity Worksheet (False-Positive Triage) · so sánh agent Claude vs ChatGPT/Gemini · tìm research paper ≥B ≤5 năm. Các file đã có skeleton sẵn.

Chúc nộp đúng hạn — hẹn ở session mới!

## Phiên 2: 21:47 22/10/2026 → 23:08 23/10/2026  (session `3be21d17`)

### Prompt 2.1 (21:47 22/10/2026)

```text
Đọc kỹ nội dung, quy định, những thứ liên quan để cùng tôi hoàn thành công việc để nộp bài trước 24/10/2026. Tôi chính là Ngọc. Bạn có thể đọc nhưng bỏ qua các prompt_log vì khá dài và không cần thiết. Cũng không cần đọc hết, nhưng phải nắm được nên bắt đầu làm gì, và bám sát theo yêu cầu đề bài.
```

**Claude:**

Đang đọc đề bài T09 và Seminar_Guide để chốt yêu cầu nộp Lần 2.

**Claude:**

Mình đã đọc xong phần cần thiết: đề T09, Seminar_Guide, yêu cầu seminar, phân công, roadmap, khung User_Guide và slide, cùng kết quả triage W04 của An và Hương. Prompt log mình bỏ qua.

**Tình hình hiện tại (22/10, còn khoảng 1,5 ngày đến 00h 24/10)**
- **Đã có:** Proposal Lần 1, bảng lỗi gộp, và các khung (User_Guide, slide EN+VI, prompt template). Kết quả quét W04 cũng đã có: Semgrep của An và ZAP baseline của Hương.
- **Chưa có:** Phần lớn nội dung chính vẫn để `TODO`. Các thư mục `activity/`, `demo/`, `scripts/` mới chỉ có README.
- Mình đã fetch remote: Từ sau W04 chưa có commit mới nào trên các nhánh. Mình chỉ ghi nhận để Ngọc nắm khi gom bài, không nhắc hay giục hai bạn.

**Những yêu cầu bắt buộc của đề T09 (dễ bị trừ điểm nếu thiếu)**
1. **Activity Worksheet (chiếm 20%)** gồm **12 finding SAST lẫn lộn**, xếp loại real / false positive / need more info. Phải có answer key kèm reproducer, và nhóm khác tự làm được trong ≤25 phút.
2. **User_Guide (20%)** có ≥6 mục bằng tiếng Anh, kèm mục **Failure Modes** nêu ≥3 cách tool đánh lừa người dùng.
3. Có **≥2 PoC** (SQLi và XSS), và so sánh **fix do AI đề xuất với fix thật**.
4. Demo thể hiện **1 tính năng của tool truyền thống + 1 tính năng AI**, và có đủ **Record & Playback / Data-driven / Checkpoints**. Phần này hiện chưa ai nhận.
5. Theo note thầy thêm ngày 16/10, mỗi lỗ hổng cần đủ: CVE ≤5 năm, cách detect thủ công, cách detect bằng tool, và paper rank ≥B (CORE/CCF) ≤5 năm.

**Phần của Ngọc, xếp theo thứ tự ưu tiên**
| # | Việc | Lý do |
| --- | --- | --- |
| 1 | **Gom bộ finding SAST và cho Claude triage** | Một lần làm dùng được cho cả Worksheet, Failure Modes, §3.3/§4.4 và so sánh agent |
| 2 | **Activity_Worksheet.md** cùng answer key | 20% rubric, Ngọc chủ trì |
| 3 | Viết A06 / A09 / SSRF theo khung 7 bước | Gồm CVE, paper, PoC A06 trên EShop |
| 4 | Các mục của Ngọc trong User_Guide | §1 Intro, §2.4, §3.3, §4.4, §5 Failure Modes, Phụ lục |
| 5 | So sánh agent | Ngọc tự chạy ChatGPT/Gemini với cùng prompt |
| 6 | Ghép báo cáo, điền slide, rồi đóng gói | Git log, AI declaration, PDF, zip, Seminar contribution sheet |

Ngoài gói Lần 2 còn **Weekly W05** (19–23/10), cần nộp trước khi thầy kiểm tra vào thứ Bảy 25/10.

**Mình đề xuất bắt đầu từ bước 1**
Kết quả Semgrep hiện tại chỉ có **3 finding, cả 3 đều là lỗi thật** (cùng rule `hardcoded-jwt-secret`). Như vậy không đủ để làm 12 thẻ "lẫn lộn" có cả false positive. Hướng mình đề xuất:
- Chạy lại Semgrep với các ruleset rộng hơn (`p/javascript`, `p/react`, `p/nodejsscan`, `p/secrets`). Bản Semgrep dùng giống An (Docker `semgrep/semgrep:1.180.0`) để kết quả so được với nhau. An cũng đã ghi cách kiểm chứng này trong triage của mình.
- Mình đọc lại từng finding trong `eshop-sut/` để gán TP / FP / need more info, kèm file:dòng. Không có finding nào được kết luận mà chưa đối chiếu code.

**Cần Ngọc làm:** Docker trên máy đã cài nhưng daemon chưa chạy. Ngọc **mở Docker Desktop** là mình chạy được ngay. Nếu muốn làm việc khác trước, mình có thể bắt đầu bước 3: tìm CVE và paper cho A06/A09/SSRF, phần này không cần tool.

Ngọc chọn hướng nào?

### Prompt 2.2 (21:53 22/10/2026)

```text
Trước khi làm, tôi cần bạn biết những file sẽ nộp:
- Slide (GV bắt đầu đọc từ slide): text based files (Markdown) + binary based files (Powerpoint, PDF)

- Báo cáo: text based files (Markdown) + binary based files (PDF)

- Demo video links: text based files (Markdown)

- Scripts / source codes

- Seminar contribution: "D:\Dang\Test\CSC13003-CQ-Software Testing-CT4-VN-20261015T045955Z-1-001\CSC13003-CQ-Software Testing-CT4-VN\Seminars\2022-2023-HK2-GroupXX-Project Contribution.xlsx"

- Git commit log: text based files (Markdown)

- AI usage declaration: text based files (Markdown) + binary based files (PDF)

Bạn phải đảm bảo rằng luôn kiểm tra trạng thái, cập nhật đúng các file này để có bài nộp đầy đủ. Ngoài ra folder "D:\Dang\Test\CSC13003-CQ-Software Testing-CT4-VN-20261015T045955Z-1-001\CSC13003-CQ-Software Testing-CT4-VN" chứa các slide, nội quy seminar, bài học,... bạn có thể đọc thêm nếu cần.
```

**Claude:**

Mình sẽ tạo một file theo dõi gói nộp trong repo, để lần nào cũng đối chiếu được trạng thái thực tế của 7 hạng mục.

**Claude:**

Giờ mình cập nhật memory để những lần sau vẫn bám đúng danh sách file nộp này.

**Claude:**

Mình đã ghi lại 7 hạng mục nộp và từ giờ sẽ theo dõi chúng qua một file trong repo.

**File mới: [admin/Checklist_Lan2.md](admin/Checklist_Lan2.md)**
- Có một bảng 7 hạng mục. Mỗi dòng ghi đường dẫn file Markdown, đường dẫn bản PDF/pptx/xlsx và trạng thái (⬜ chưa có / 🟨 đang làm / ✅ xong / 📦 đã vào zip).
- Có danh sách các yêu cầu nội dung phải đủ trước khi nộp (PoC, pairing, Failure Modes, khung 7 bước, Worksheet…).
- Mỗi lần làm xong một phần, mình sẽ cập nhật bảng này.

**Trạng thái hiện tại:**

| Hạng mục | Trạng thái |
| --- | --- |
| Slide, Báo cáo, Scripts | 🟨 mới có khung |
| Demo links, Contribution, Git log, AI declaration | ⬜ chưa có |

**Chỗ mình tự chọn, Ngọc xem có cần đổi không:**
- **Thư mục cho file Lần 2:** Mình đặt Git log, AI declaration và file Contribution vào `admin/lan2/`, tách riêng khỏi `admin/weekly/`.
- **File demo:** Mình đặt tên là `demo/Demo_Videos.md`.

**Phát hiện mới khi đọc thư mục tài liệu môn:**
1. **File Seminar contribution** có 2 sheet:
   - Summary: Course, Class, Group, rồi số task / giờ / commit và % đóng góp cho từng người.
   - Tasks: Mỗi người **≥5 task**, mỗi task kèm minh chứng.
   - Template để sẵn 5 sinh viên, nhóm mình có 3 người nên cần xóa 2 dòng thừa. Cách điền mình đã ghi trong checklist §3.
2. **`Seminars/InClass-Activities(...)/T09_..._InClass.pptx`** là deck mẫu 8 slide cho False-Positive Triage Sprint, có ghi "Need to be updated by Seminar Group". Deck này không nằm trong 7 hạng mục Lần 2, nhưng phải cập nhật trước buổi seminar. Mình đã ghi vào mục "để sau" của checklist, cùng với Weekly W05.

Memory cũng đã cập nhật: Contribution là file Excel template của môn, không phải Google Sheet.

**Lệnh commit cho Ngọc:**
```
git add admin/Checklist_Lan2.md
git commit -m "[admin] add seminar round-2 submission checklist"
```

**Bước tiếp theo**, giống đề xuất lúc nãy: Ngọc mở **Docker Desktop** để mình chạy Semgrep với nhiều ruleset hơn. Đây là nguyên liệu cho Worksheet, Failure Modes và AI triage. Nếu Ngọc chưa tiện mở Docker, mình làm A06/A09/SSRF trước (tìm CVE và paper).

### Prompt 2.3 (22:23 22/10/2026)

```text
Chưa được, chúng ta phải thiết lập nơi làm việc đã. Bây giờ là W05 mà, nên có folder W05 để các thành viên bổ sung AI log các thứ vào. Còn phần nộp thầy đương nhiên là tổng hợp hết tất cả. Hiểu ý tôi không? Vì sau đó chúng ta còn kéo dài tới W12 lận.
```

**Claude:**

Ý Ngọc là cần hai lớp tách nhau:
- **Theo tuần (`weekly/W05` … `W12`):** Chỗ từng người bỏ ghi chú và AI log của tuần đó. Coordinator gom lại để nộp weekly.
- **Bài nộp thầy (Lần 2, rồi bản cuối Tuần 12):** Gộp **từ tất cả các tuần**, không chỉ tuần hiện tại.

Mình dựng như vậy. Trước tiên mình xem lại định dạng các file tổng hợp của W04.

**Claude:**

Giờ mình chuyển checklist vào `admin/seminar/Lan2/` và sửa lại đường dẫn bên trong cho khớp.

**Claude:**

Mình hiểu ý Ngọc rồi và đã dựng xong nơi làm việc theo hai lớp:

```
admin/
  weekly/W05/          ← nơi các bạn bỏ ghi chú + AI log của tuần 19–23/10
    README.md          ← hướng dẫn bỏ file gì, hạn mấy giờ
    23120061.md        ← khung ghi chú tuần của Ngọc
  seminar/             ← gói nộp thầy Vũ, tổng hợp từ đầu tới lúc nộp
    README.md          ← giải thích 7 hạng mục nằm ở đâu
    Lan2/Checklist.md  ← bảng theo dõi trạng thái (chuyển từ admin/Checklist_Lan2.md)
    (Final/ sẽ tạo ở W12)
```

- **Mỗi tuần:** Từ W06 đến W12 dựng thêm `weekly/W<ID>/` y như W05. Mỗi folder chỉ chứa log của tuần đó.
- **Mỗi đợt nộp thầy:**
  - AI declaration gộp từ mọi `weekly/W*/`.
  - Git log lấy toàn bộ lịch sử.
  - File contribution nằm trong `seminar/<đợt>/`.
  - Slide, báo cáo, demo, scripts vẫn ở thư mục riêng của chúng, không chép trùng.
- **Sửa thêm:**
  - [admin/README.md](admin/README.md) và [README.md](README.md) mô tả thêm lớp `seminar/`.
  - [.gitignore](.gitignore) bỏ qua thêm `Group05_*.zip` (file zip nộp seminar). Trước đó chỉ bỏ qua zip weekly `Group05-*.zip`.
  - Memory đã ghi lại quy ước này.

**Ngọc cần xác nhận:** Trong [admin/weekly/W05/README.md](admin/weekly/W05/README.md) mình tạm đặt **hạn bỏ file là 18h thứ Sáu 23/10**, để còn thời gian gộp trước 00h 24/10. Nếu Ngọc muốn giờ khác, mình sửa trước khi commit.

Checklist đã được commit trước đó, nên git đang hiện nó là file bị xóa. Ngọc commit thành 2 commit theo lệnh dưới, git sẽ nhận ra đây là đổi tên:
```
git add admin/Checklist_Lan2.md admin/seminar/ admin/README.md README.md .gitignore
git commit -m "[admin] add seminar submission folder with round-2 checklist"

git add admin/weekly/W05/
git commit -m "[admin] set up week-5 workspace"
```

Sau khi commit và push, Ngọc báo các bạn là đã có folder W05. Xong bước này, mình quay lại việc chính: chạy Semgrep (cần Ngọc mở Docker Desktop) hoặc làm A06/A09/SSRF trước.

### Prompt 2.4 (22:28 22/10/2026)

```text
File prompt_log của tôi sẽ sinh ra sau sao?
```

**Claude:**

Ngọc đã đổi hạn bỏ file thành 22h, mình ghi nhận. Giờ mình xem script xuất log để trả lời cho chính xác.

**Claude:**

Có. Log W05 của Ngọc sẽ được sinh **cuối tuần, sau khi đã xong việc**, tức là trước hạn 22h 23/10. Lý do là log phải chứa đủ mọi prompt của tuần, kể cả các prompt làm User_Guide, slide và đóng gói vào ngày 23/10. Nếu sinh bây giờ thì mai lại phải sinh lại.

**Nguồn dữ liệu:** Claude Code lưu transcript của từng phiên ở `C:\Users\Lenovo\.claude\projects\`. Mình đã kiểm tra thực tế:

| Thư mục transcript | Nội dung | Có vào log W05 không? |
| --- | --- | --- |
| `d--Dang-Test-DA` (mở tại repo DA) | T09 seminar. Từ 19/10 đến giờ có 1 prompt (22/10, phiên `e7be2706`) và 4 prompt của phiên này (`3be21d17`) | **Có**, lọc theo khoảng 19/10 00:00 → 23/10 23:59 (giờ VN) |
| `d--Dang-Test` (mở tại `D:\Dang\Test`) | Các phiên 12–21/10 đều là **HW02** (FR-17, FR-07, FR-04…) | **Không**, để không lẫn bài khác |

Như vậy log W05 sẽ chỉ gồm các phiên làm trong repo DA.

**Định dạng:** Giữ giống hệt log W04 (`admin/weekly/W04/23120061_prompt_log.md`):
- Nhóm theo phiên, đánh số "Prompt x.y", kèm giờ VN.
- Giữ nguyên văn prompt Ngọc gõ và phần trả lời dạng text của Claude.
- Bỏ phần hệ thống chèn vào, ngữ cảnh IDE và nội dung tool.

**Một vấn đề:** Script đã dùng để xuất log W04 **không được lưu ở đâu cả**. Mình đã tìm trong `D:\Dang\Test` và không thấy. Script có sẵn `Homeworks/HW01/tools/export_prompt_log.py` thì lại cố định thư mục HW01 và định dạng khác. Dự án còn kéo dài tới W12, nên mình đề xuất viết một script dùng lại được mỗi tuần, ví dụ:
```
python export_week_log.py --from 2026-10-19 --to 2026-10-23 --out admin/weekly/W05/23120061_prompt_log.md
```

**Ngọc chọn chỗ lưu script:**
- **(a) `admin/tools/export_week_log.py` trong repo.** An và Hương cũng dùng Claude Code nên có thể tái sử dụng (chỉ đổi thư mục transcript). Đồng thời đây cũng là minh chứng về cách nhóm sinh log.
- **(b) Ngoài repo**, cạnh script HW01 (`D:\Dang\Test\Homeworks\HW01\tools\`), chỉ Ngọc dùng.

Mình nghiêng về **(a)**. Ngọc chọn xong, mình viết script ngay và chạy thử ra một file nháp trong scratchpad, đối chiếu định dạng với W04. Bản chính thức thì cuối tuần mới sinh.

### Prompt 2.5 (22:39 22/10/2026)

```text
Lưu vào draft, mỗi mình xài thôi.
```

**Claude:**

Mình viết script vào `draft/tools/`, định dạng y như log W04, rồi chạy thử lại khoảng thời gian của W04 để đối chiếu với file đã nộp.

**Claude:**

Số prompt lệch nhau: file W04 có 137, bản chạy lại có 167. Mình đối chiếu xem lệch ở đâu.

**Claude:**

Số prompt đã khớp: **137 = 137**. Còn 2 chênh lệch nhỏ về hiển thị, mình xem nốt.

**Claude:**

Mình đã viết xong script ở [draft/tools/export_week_log.py](draft/tools/export_week_log.py). Thư mục `draft/` không đưa lên git nên chỉ Ngọc dùng.

**Kiểm tra:** Mình chạy lại script cho đúng khoảng thời gian của W04 và so với log W04 đã nộp:
- Số prompt khớp **137/137**, cùng số phiên, cùng mốc giờ từng prompt.
- Khác biệt duy nhất: Các dòng `#` nằm **trong khối code** được giữ nguyên thay vì đổi thành chữ đậm. Như vậy đúng nguyên văn hơn, và trong khối code thì `#` cũng không hiển thị thành tiêu đề.
- Script chỉ đọc transcript của repo DA. Các phiên HW02 (mở ở `D:\Dang\Test`) không bị lẫn vào.

**Cần Ngọc quyết:** Log W04 được xuất lúc khoảng **10:57 sáng 16/10**. Sau đó còn **29 prompt chiều tối 16/10** (11:26 → 20:23), là lúc hoàn thiện gói W04, **chưa nằm trong log nào**. Mình đề xuất log W05 **nối tiếp ngay từ mốc đó**, để gói Lần 2 (gộp mọi tuần) không bị thiếu khoảng nào:
```
python draft/tools/export_week_log.py --from "2026-10-16 10:58" --to 2026-10-23 \
  --out admin/weekly/W05/23120061_prompt_log.md \
  --note "Nối tiếp log W04 (xuất lúc ~10:57 16/10): Gồm cả các prompt chiều 16/10 hoàn thiện gói W04."
```
Bản xem trước đang có **2 phiên, 35 prompt**. Bản chính thức sẽ chạy tối 23/10, sau khi Ngọc xong việc, trước hạn 22h.

Mình đã ghi vào memory: vị trí script, quy tắc chỉ lấy phiên repo DA, và cách tuần sau nối tiếp đúng mốc tuần trước dừng.

Ngọc đồng ý nối tiếp từ 16/10 10:58 không? Nếu được, mình quay lại việc chính: chạy Semgrep (cần mở Docker Desktop) hoặc làm A06/A09/SSRF.

### Prompt 2.6 (23:11 22/10/2026)

```text
Tuần nào xuất đúng vào tuần đó.
```

**Claude:**

Hiểu rồi: Log tuần nào chỉ chứa prompt của tuần đó. Mình tính tuần từ **Thứ Hai 00:00 đến hết Chủ Nhật**, để cuối tuần không rơi ra ngoài tuần nào. Như vậy 29 prompt chiều 16/10 thuộc **W04**, nên mình xuất lại log W04 cho đủ tuần (vẫn bỏ phiên 30/09 như bản cũ).

**Claude:**

Để chắc phần cũ không bị đổi, mình xuất riêng phần trước 10:58 16/10 rồi so với bản W04 đã commit.

**Claude:**

Không tài liệu nào nhắc số prompt hay mốc giờ, nên chỉ file log thay đổi. Mình cập nhật lại memory theo quy tắc mới.

**Claude:**

Từ giờ mình tính mỗi tuần là **Thứ Hai 00:00 → hết Chủ Nhật** (giờ VN), log tuần nào chỉ chứa prompt của tuần đó.

**W04:** 29 prompt chiều 16/10 thuộc W04 nhưng bản đã nộp bị cắt lúc 10:57 sáng. Mình đã xuất lại [admin/weekly/W04/23120061_prompt_log.md](admin/weekly/W04/23120061_prompt_log.md) cho đủ tuần, giờ là **166 prompt** (bản cũ 137).
- Mình đã so riêng phần trước 10:57 với bản đã commit: Nội dung cũ giữ nguyên.
- Phần thêm gồm 29 prompt mới, câu trả lời của Claude cho prompt lúc xuất (bản cũ bị cắt khi đang trả lời), và dòng "(Không có phản hồi)" ở 2 prompt bị dừng giữa chừng.
- Không file W04 nào ghi số prompt hay mốc giờ, nên chỉ file log thay đổi.
- Gói weekly W04 đã nộp thì vẫn như cũ. Bản đầy đủ này sẽ nằm trong gói Lần 2, vì gói đó gộp mọi tuần.

**W05:** Tối 23/10, khi xong việc và trước 22h, chạy:
```
python draft/tools/export_week_log.py --from 2026-10-19 --to 2026-10-25 --out admin/weekly/W05/23120061_prompt_log.md
```
Nếu sau đó trong tuần còn prompt mới thì chạy lại lệnh này. Script và memory đã ghi theo quy tắc này.

**Lệnh commit cho Ngọc** (thêm vào 2 commit dựng folder lần trước):
```
git add admin/weekly/W04/23120061_prompt_log.md
git commit -m "[admin] complete Ngoc week-4 prompt log with 16/10 afternoon prompts"
```

Nơi làm việc đã xong. Bước tiếp theo là chạy Semgrep với nhiều ruleset hơn, để có nguyên liệu cho Worksheet, Failure Modes và AI triage. Ngọc mở Docker Desktop giúp mình. Nếu chưa tiện, mình làm A06/A09/SSRF trước.

### Prompt 2.7 (23:12 22/10/2026)

```text
Tiện thể tạo cho tôi 1 checklist công việc của tôi từ giờ cho đến lúc nộp bài và bỏ vào draft, mỗi lần xong lần nào thì cập nhật để tôi có thể theo dõi và không sót việc nào. Phía dưới thêm 1 checklist những file nộp bài và tiến độ của các file đó để lúc nộp/làm bài tôi không bỏ sót luôn.
```

**Claude:**

Mình đã tạo [draft/Checklist_Ngoc.md](draft/Checklist_Ngoc.md). Thư mục `draft/` không đưa lên git nên file này chỉ Ngọc dùng.

**Phần 1 — Việc của Ngọc**, chia 9 nhóm theo thứ tự làm:

| Nhóm | Nội dung | Trạng thái |
| --- | --- | --- |
| A | Dựng nơi làm việc | Đã làm xong, đang **chờ Ngọc commit** |
| B | Chạy Semgrep với nhiều ruleset hơn, cho Claude triage, so sánh ChatGPT/Gemini | Chưa làm |
| C | Activity Worksheet (12 thẻ + đáp án, làm được ≤25') | Chưa làm |
| D | A06 / A09 / SSRF theo khung 7 bước | Chưa làm |
| E | User_Guide: các mục của Ngọc, ghép phần của An/Hương, xuất PDF | Chưa làm |
| F | Slide EN + VI, xuất pptx/pdf | Chưa làm |
| G | `demo/Demo_Videos.md` | Chưa làm |
| H | Đóng gói Lần 2 (sau 22h 23/10, nộp trước 00h 24/10) | Chưa làm |
| I | Weekly W05 (nộp trước thứ Bảy 25/10) | Chưa làm |

Những việc phải chờ người khác mình đánh dấu ⏳ (ví dụ link video, PoC, custom rule), để Ngọc biết chỗ nào cần ghép vào.

**Phần 2 — Bảng file nộp Lần 2**, mỗi file một dòng, tách riêng bản md và bản pdf/pptx/xlsx. Mỗi dòng có trạng thái (⬜ / 🟨 / ✅ / 📦) và ghi rõ còn thiếu gì. Hiện có 4 file đang là khung, 10 file chưa có.

Mỗi khi xong một việc, mình sẽ tick vào checklist, sửa dòng "Cập nhật lần cuối", và giữ bảng Phần 2 khớp với bảng chung của nhóm [admin/seminar/Lan2/Checklist.md](admin/seminar/Lan2/Checklist.md). Quy tắc này mình đã ghi vào memory.

Việc tiếp theo trong checklist là **B: mở Docker Desktop để chạy Semgrep**. Ngọc commit nhóm A xong thì báo mình.

### Prompt 2.8 (23:23 22/10/2026)

```text
Tôi đã mở docker rồi. 

Thông tin ngoài lề: Về phần AI, mình bắt buộc phải tự viết prompt hay sao? Có thể cài skill của người khác không hoặc set bộ skill để cho tác vụ này?
```

**Claude:**

Mình chạy Semgrep trước. Song song đó, mình kiểm chứng câu hỏi về skill để trả lời có căn cứ.

**Claude:**

Docker đã chạy, nhưng máy Ngọc chưa có image Semgrep (An quét trên máy An). Mình tải đúng bản 1.180.0 giống An, trong lúc đó tìm hiểu câu hỏi về skill.

**Claude:**

Image Semgrep đang tải ngầm. Tải xong mình chạy quét ngay. Trong lúc chờ, mình trả lời câu hỏi về prompt và skill. Các ý dưới đây đều lấy từ tài liệu môn và trang GitHub gốc.

**Có bắt buộc tự viết prompt không? — Không**
- **Seminar_Guide §7:** Seminar thuộc **AI Category 5**, nhóm được dùng **bất kỳ công cụ AI nào**. Có 3 ràng buộc:
  - Mọi sản phẩm AI tạo ra phải có người review và chỉnh sửa.
  - Trích nguồn gốc, không trích AI.
  - Khai báo **tool, tóm tắt prompt và kết quả** trong [AI-02].
- **Đề T09** chỉ yêu cầu dùng AI để triage, viết nháp PoC và fix, rồi **audit cả hai**. Đề không yêu cầu prompt phải tự viết.
- **Yêu cầu seminar chung:** Phần AI phải có demo cụ thể, **"có khả năng tổng quát hóa, tái sử dụng"**. Một bộ skill dựng sẵn đáp ứng ý này còn tốt hơn prompt viết tay dùng một lần.

**Cài skill của người khác được không? — Được, và có bộ rất hợp**
**Trail of Bits** (công ty audit bảo mật) có repo [trailofbits/skills](https://github.com/trailofbits/skills) gồm các plugin Claude Code. Những plugin sát với T09 nhất:

| Plugin | Làm gì | Hợp với phần nào của mình |
| --- | --- | --- |
| **vulnerability-triage-brocards** | Phân loại finding theo 7 nguyên tắc, ra kết quả **ACCEPT / DISMISS / NEEDS-MORE-INFO** | **Trùng khớp 3 nhãn của Activity** (real / false positive / need more info) |
| **fp-check** | Xác minh true/false positive qua 6 bước (data flow → khai thác được không → tác động → nháp PoC → tự phản biện → gate review) | Triage + nháp PoC (đúng yêu cầu brief) |
| **static-analysis** | Semgrep, CodeQL, đọc SARIF | Đọc output Semgrep |
| **semgrep-rule-creator** | Viết custom rule Semgrep | Hỗ trợ phần custom rule của An |

**Lưu ý khi dùng:**
1. **License CC-BY-SA-4.0:** Phải ghi công Trail of Bits trong References và AI declaration. Nếu sửa rồi đưa bản sửa vào repo thì bản đó phải giữ cùng license.
2. **Cài bằng lệnh `/plugin`, Ngọc tự gõ** (mình không chạy được lệnh `/` thay Ngọc):
   ```
   /plugin marketplace add trailofbits/skills
   /plugin menu
   ```
3. **Plugin có thể chạy code và hook.** Ví dụ fp-check có hook không cho agent dừng cho tới khi đủ các gate. Nên chỉ cài đúng plugin cần dùng, đừng cài cả bộ.
4. **Không thay được việc kiểm chứng:** Kết quả skill vẫn phải đối chiếu với code và response thật của EShop.

**Mình đề xuất**
Giữ prompt template của nhóm làm **mốc so sánh**, rồi thêm skill như một biến thể. Cùng một bộ finding sẽ được chạy qua:
1. Prompt template của nhóm (Claude).
2. Skill `vulnerability-triage-brocards` / `fp-check` (Claude và Trail of Bits).
3. ChatGPT / Gemini với cùng prompt.

Phần so sánh agent như vậy sẽ có chiều sâu hơn: thấy được khác biệt giữa "prompt tự viết" và "skill chuyên gia", không chỉ giữa các model. Đây cũng là nội dung tốt cho mục Failure Modes và cho slide "AI in the loop".

Nếu Ngọc đồng ý, Ngọc cài 2 plugin `vulnerability-triage-brocards` và `fp-check` bằng các lệnh trên. Mình sẽ ghi việc này vào checklist (mục B). Còn Semgrep thì mình chạy tiếp khi image tải xong.

### Prompt 2.9 (23:27 22/10/2026)

```text
<task-notification>
<task-id>bja83j59n</task-id>
<tool-use-id>toolu_01J5AhDVejXqj6KBYuDTkt62</tool-use-id>
<output-file>C:\Users\Lenovo\AppData\Local\Temp\claude\d--Dang-Test-DA\3be21d17-e504-4c48-9367-9f5c1f30eba5\tasks\bja83j59n.output</output-file>
<status>completed</status>
<summary>Background command "Pull Semgrep 1.180.0 Docker image" completed (exit code 0)</summary>
</task-notification>
```

**Claude:**

Image đã tải xong. Mình chạy Semgrep riêng từng ruleset, để biết ruleset nào bắt được gì (dùng cho mục Failure Modes). Phạm vi quét giống An: `backend`, `frontend-web`, `frontend-admin`.

**Claude:**

Kết quả lần quét đầu có mấy điểm đáng chú ý. Mình xem code tại các dòng được báo trước khi kết luận.

**Claude:**

Mình đã kiểm tra đủ. Giờ mình ghi kết quả triage thành file minh chứng trong thư mục W05 của Ngọc.

**Claude:**

Đã chạy xong Semgrep và triage. Kết quả nằm ở [admin/weekly/W05/23120061/semgrep_extended_triage.md](admin/weekly/W05/23120061/semgrep_extended_triage.md), kèm 13 cặp file `.json`/`.log` (mỗi ruleset một cặp).

**Kết quả chính:**
- Chạy **13 ruleset**. Sau khi bỏ trùng còn **13 finding: 9 real, 3 false positive, 1 need more info**. Từng finding mình đã đối chiếu code thật.
- Bộ này hợp làm thẻ cho Activity Worksheet vì có đủ cả 3 nhãn:
  - **FP về CSRF** (`server.js:7`): EShop gửi JWT qua header Bearer, không dùng cookie, nên CSRF không áp dụng.
  - **FP về "timing attack"** (`server.js:103`): Dòng đó chỉ so `token == null`.
  - **FP về `http://localhost`** trong script test.
  - **Need more info** ở chỗ so mật khẩu (`server.js:46`). Lỗi thật ở đó là mật khẩu lưu dạng rõ, rule không nhắc tới.

**4 phát hiện dùng cho Failure Modes:**
1. **Tên ruleset không nói lên độ phủ:** SQLi tìm kiếm sản phẩm **không** bị `p/owasp-top-ten` hay `p/sql-injection` bắt, nhưng **`p/expressjs` bắt được** (`server.js:144`). Như vậy kết luận "Semgrep bắt 0/7 lỗi injection" ở W04 chỉ đúng với ruleset An đã chạy. Thông tin này mình đã ghi trong file triage để An tham khảo khi viết mục A05.
2. **XSS vẫn bị bỏ sót với mọi ruleset.** Các ruleset `p/react`/`p/xss` chỉ chạy 4–11 rule, và log gợi ý `semgrep login` để có thêm rule. Rule nào bị khóa thì mình **chưa kiểm chứng**.
3. **Nhiễu do trùng:** 7/13 finding cùng một lỗi gốc (khóa JWT ghi cứng). Có finding còn báo lệch sang dòng `require`.
4. **JSON không kèm code khi chưa đăng nhập:** Cả 32 kết quả đều chỉ có `"requires login"` ở chỗ đoạn code. Vì vậy khi đưa vào AI triage phải tự thêm code.

**Lệnh commit:**
```
git add admin/weekly/W05/23120061/
git commit -m "[semgrep] add extended 13-ruleset scan and triage for EShop"
```

**Ngọc cần quyết 2 việc trước bước AI triage:**
1. **Có cài plugin Trail of Bits không?** Nếu có, Ngọc gõ `/plugin marketplace add trailofbits/skills` rồi cài `vulnerability-triage-brocards` + `fp-check`. Lúc đó AI triage sẽ chạy 3 nhánh trên cùng 13 finding: prompt template của nhóm, skill Trail of Bits, ChatGPT/Gemini.
2. **Có `semgrep login` (tài khoản free) để thử thêm rule XSS không?** Không bắt buộc. Nếu làm sẽ có thêm căn cứ cho Failure Mode số 2, nhưng phải tạo tài khoản bên ngoài.

Checklist cá nhân đã cập nhật (mục B).

### Prompt 2.10 (23:37 22/10/2026)

```text
Ghi thêm luật này cho tôi, không xài dấu — và ·
```

**Claude:**

Mình ghi luật vào memory trước, rồi sửa các file đã tạo trong phiên này.

**Claude:**

Mình sửa từng chỗ theo ngữ cảnh: thay bằng ":", ",", ngoặc đơn, "|" hoặc xuống dòng.

**Claude:**

Hai dòng trong script chưa khớp do cách thoát ký tự. Mình kiểm tra lại bằng Python cho chính xác (`grep` đang đếm nhầm cả dấu "–").

**Claude:**

Mình đã ghi luật vào memory: **không dùng "—" và "·"** trong mọi thứ mình viết, gồm file repo, draft, output script và cả câu trả lời chat. Tùy ngữ cảnh mình sẽ thay bằng ":", ",", ngoặc đơn, "|" hoặc xuống dòng.

**Đã sửa các file tạo hoặc sửa trong phiên này (chưa commit):**
- `admin/seminar/README.md`, `admin/seminar/Lan2/Checklist.md`, `admin/README.md`
- `admin/weekly/W05/README.md`, `admin/weekly/W05/23120061.md`, `semgrep_extended_triage.md`
- `draft/Checklist_Ngoc.md`
- Script xuất log: Tiêu đề giờ có dạng `## Phiên 1: ...` và `### Prompt 1.1 (22:59 01/10/2026)`. Log W04 mình đã xuất lại theo định dạng này.

Kiểm tra bằng Python cho thấy các file trên không còn dấu nào.

**Hai chỗ mình chưa động tới:**
1. **Nội dung nguyên văn trong prompt log** (prompt của Ngọc và câu trả lời cũ của Claude) vẫn còn "—". Đây là trích nguyên văn nên không được sửa.
2. **Các file đã commit từ trước:** 27 file `.md` (W04 report, AI declaration, User_Guide, slide, Phan_cong…) còn **461 chỗ** dùng 2 dấu này. Các file sắp làm tiếp như User_Guide và slide thì mình sẽ dọn khi điền nội dung. Riêng gói W04 đã nộp, Ngọc có muốn sửa luôn không?

**Một chỗ cần Ngọc xác nhận:** Dấu "–" (gạch ngắn) trong khoảng số như `19–23/10` hay `server.js:46–64` mình vẫn giữ, vì luật chỉ nhắc "—". Nếu Ngọc muốn đổi luôn sang "-" thì báo mình.

Lệnh commit ở các bước trước vẫn dùng được nguyên, vì vẫn là những file đó.

### Prompt 2.11 (00:02 23/10/2026)

```text
Ủa sửa tổng 33 file mà sao commit vẫn như trên được?
```

**Claude:**

Ngọc nói đúng, câu trước của mình sai. Thực tế như sau:

**1. Mình không sửa 33 file.** Con số 27 file / 461 chỗ chỉ là mình **đếm** trong các file đã commit từ trước. Mình chưa động vào các file đó vì đang chờ Ngọc quyết. Số file thật sự thay đổi lúc này là:
```
 M admin/README.md
 M admin/seminar/Lan2/Checklist.md
 M admin/seminar/README.md
 M admin/weekly/W04/23120061_prompt_log.md
 M admin/weekly/W05/23120061.md
 M admin/weekly/W05/README.md
?? admin/weekly/W05/23120061/          (kết quả Semgrep + triage)
```
Các file trong `draft/` (checklist cá nhân, script) không đưa lên git nên không xuất hiện ở đây.

**2. Lệnh commit cũ không dùng lại được.** Mình vừa xem `git log` thì thấy Ngọc **đã commit** 3 bước trước (`2a7d952`, `4b501a4`, `7ea4565`). Phần bỏ dấu là thay đổi **mới** trên các file đó, nên cần commit mới. Đúng ra mình phải kiểm tra `git status` trước khi nói câu đó.

**Lệnh commit đúng cho trạng thái hiện tại** (3 commit, mỗi commit một loại việc):
```
git add admin/README.md admin/seminar/README.md admin/seminar/Lan2/Checklist.md admin/weekly/W05/README.md admin/weekly/W05/23120061.md
git commit -m "[admin] replace em dashes and middle dots in coordination docs"

git add admin/weekly/W04/23120061_prompt_log.md
git commit -m "[admin] reformat Ngoc week-4 prompt log headings"

git add admin/weekly/W05/23120061/
git commit -m "[semgrep] add extended 13-ruleset scan and triage for EShop"
```
Commit thứ hai chỉ đổi dòng tiêu đề Phiên/Prompt. Nội dung nguyên văn bên trong log vẫn giữ nguyên.

Từ giờ, trước khi đưa lệnh commit, mình sẽ chạy `git status` và `git log` để lệnh khớp với trạng thái thật.

### Prompt 2.12 (00:05 23/10/2026)

```text
Checklist của Ngọc bạn nên phân theo giờ, cho tới khi 22h tổng hợp và nộp bài để tôi còn biết đường cố gắng không kéo giờ.
```

**Claude:**

Trước khi chia giờ, mình kiểm tra lại lịch: 22/10 là thứ Năm, nên **23/10 là thứ Sáu và 24/10 là thứ Bảy**. Trong các checklist, mình đã ghi nhầm là "Thứ Bảy 25/10". Như vậy Weekly W05 cũng phải xong cùng đợt với gói Lần 2. Mình sửa luôn chỗ này.

**Claude:**

Ngọc đã commit xong cả 3 commit. Mình sửa ngày trong checklist chung, rồi viết lại checklist cá nhân theo khung giờ.

**Claude:**

Mình đã chia [draft/Checklist_Ngoc.md](draft/Checklist_Ngoc.md) theo giờ cho thứ Sáu 23/10:

| Giờ | Việc |
| --- | --- |
| 00:20–00:45 | Commit, quyết có cài plugin Trail of Bits / có `semgrep login` không, rồi đi ngủ |
| 07:30–09:30 | **B.** AI triage trên 13 finding + so sánh agent |
| 09:30–11:30 | **C.** Activity Worksheet |
| 12:30–15:00 | **D.** A06 / A09 / SSRF theo khung 7 bước |
| 15:00–17:30 | **E.** Các mục của Ngọc trong User_Guide |
| 18:30–20:30 | **F.** Slide + xuất pptx/pdf |
| 20:30–22:00 | Ghép phần An/Hương, file demo links, file Contribution, xuất PDF báo cáo |
| **22:00–23:15** | **Tổng hợp: Log W05, git log, AI declaration (khối này không được lùi)** |
| 23:15–23:45 | Nén zip, nộp Lần 2 |
| 23:45–00:00 | Dự phòng |

- **Luật chống kéo giờ:** Mỗi khối chia thành **Chốt** (bắt buộc) và **Nếu kịp**. Hết giờ mà phần Chốt chưa xong thì làm thêm tối đa 30 phút, bỏ phần Nếu kịp rồi sang khối sau.
- **Khung giờ là giả định** (ngủ khoảng 01:00–07:30, nghỉ trưa và tối mỗi lần 1 tiếng). Nếu Ngọc có lịch học thì báo để mình dời.

**Hai thay đổi khác:**
1. **Sửa ngày:** 24/10 mới là **thứ Bảy**. Trước đó mình ghi nhầm là 25/10.
2. **Không nộp Weekly W05**, theo quy tắc Ngọc vừa nói: tuần đã nộp seminar thì không nộp weekly.
   - Mình đã bỏ phần này khỏi cả 2 checklist và [admin/weekly/W05/README.md](admin/weekly/W05/README.md).
   - Folder W05 vẫn giữ, vì ghi chú và log trong đó được gộp vào gói Lần 2.
   - Quy tắc này đã ghi vào memory, áp dụng cho các tuần sau.

**Lệnh commit** (đã kiểm `git status`, hiện có đúng 2 file thay đổi):
```
git add admin/seminar/Lan2/Checklist.md admin/weekly/W05/README.md
git commit -m "[admin] fix Saturday date and drop week-5 weekly submission"
```

Trước khi ngủ, Ngọc trả lời giúp 2 câu ở khối 00:20 để sáng mai mình vào việc ngay:
1. Có cài plugin Trail of Bits không?
2. Có `semgrep login` không? Mình khuyên bỏ vì thiếu giờ.

### Prompt 2.13 (00:09 23/10/2026)

```text
Trước khi chốt các phần đó, tôi cần biết những phần đó để làm gì, phục vụ cho mục nào.
```

**Claude:**

Đây là mục đích của từng việc, kèm chỗ nó phục vụ trong bài nộp.

**1. Plugin Trail of Bits: Để làm gì?**
**Mục đích:** Có thêm một "AI triage" làm sẵn bởi chuyên gia, để so với prompt tự viết của nhóm trên cùng 13 finding.

**Phục vụ mục nào:**

| Chỗ dùng | Yêu cầu gốc | Plugin đóng góp gì |
| --- | --- | --- |
| Live demo (15%) | Rule of pairing: Phải demo 1 tính năng tool truyền thống + 1 tính năng AI | Một tính năng AI "có sẵn để cài", dễ demo |
| Activity Worksheet (20%), bước 0:18–0:23 | "Discuss which AI tool would have classified each fastest" | Đáp án có thêm cột "AI nói gì" cho từng thẻ. Nhãn của `vulnerability-triage-brocards` (ACCEPT / DISMISS / NEEDS-MORE-INFO) **trùng 3 nhãn của Activity** |
| User_Guide §3.3, §4.4 | Dùng AI triage rồi **audit** kết quả | Có 2 nguồn AI để so: prompt nhóm và skill chuyên gia |
| User_Guide §5 Failure Modes | ≥ 3 cách tool đánh lừa người dùng | Các chỗ AI gán nhãn sai trên finding thật |
| Yêu cầu seminar chung | AI "có khả năng tổng quát hóa, tái sử dụng" | Skill là gói cài đặt được, dùng lại cho dự án khác |

**Chi phí:**
- Cài mất khoảng 5 phút.
- `vulnerability-triage-brocards` nhẹ, chạy 13 finding chắc 20–30 phút.
- `fp-check` nặng: Mỗi finding phải qua 6 bước + 6 gate, có hook không cho dừng giữa chừng. Dễ ngốn cả buổi sáng.
- Phải ghi công Trail of Bits (license CC-BY-SA-4.0) trong References và AI declaration.

**Nếu bỏ:** Vẫn đạt yêu cầu bằng prompt template của nhóm + ChatGPT/Gemini. Chỉ mất đi góc so sánh "prompt tự viết vs skill chuyên gia".

**Mình khuyên:** Chỉ cài `vulnerability-triage-brocards`, bỏ `fp-check` vì thiếu giờ.

**2. `semgrep login`: Để làm gì?**
**Mục đích:** Kiểm chứng 2 điều đang là giả thuyết trong file triage:
1. Semgrep bỏ sót 3 lỗi XSS là do **rule bị khóa khi chưa đăng nhập**, hay do Semgrep CE **thật sự không bắt được**?
2. Khi đăng nhập, file JSON có kèm code không (hiện cả 32 kết quả chỉ có `"requires login"`)?

**Phục vụ mục nào:**

| Chỗ dùng | Đóng góp |
| --- | --- |
| User_Guide §5 Failure Modes | Đổi câu "chưa kiểm chứng" thành kết luận có bằng chứng |
| User_Guide §6 Troubleshooting | Ghi lỗi thật hay gặp: "output chỉ có `requires login`" và cách xử lý |
| User_Guide §2.2 (phần An) | Ghi chú cài đặt: Có đăng nhập hay không thì khác gì |
| Đầu vào AI triage | Có code sẵn trong JSON, không phải tự chép file:dòng |

**Chi phí:**
- Phải tạo tài khoản Semgrep bên ngoài (đăng nhập bằng GitHub/email).
- Quét lại 13 ruleset rồi cập nhật triage, khoảng 30–45 phút.
- Không có mục rubric nào bắt buộc việc này.

**Nếu bỏ:** Ghi trung thực trong Failure Modes là "giả thuyết, chưa kiểm chứng". Code cho AI triage thì tự chép thêm (mình làm được, vì đã có file:dòng).

**Mình khuyên:** Bỏ ở Lần 2, để dành cho bản cuối Tuần 12 nếu còn thời gian.

Ngọc chốt thế nào thì mình cập nhật checklist theo.

### Prompt 2.14 (00:12 23/10/2026)

```text
Vì nộp 90% nên làm đúng 90%, còn 10% còn lại là cải thiện, nâng cấp các thứ. Nếu 1 là cài skill của chuyên gia thì cài đi. Còn semgrep login nếu đủ thời gian thì sẽ vòng về làm sau.
```

**Claude:**

Mình kiểm tra nội dung plugin trước khi cài, vì plugin có thể kèm hook hoặc script chạy trên máy.

**Claude:**

CLI có sẵn lệnh `claude plugin`, nên mình cài thay Ngọc được. Trước tiên mình thêm marketplace (tải repo về máy) để đọc nội dung plugin trước khi cài.

**Claude:**

Plugin chỉ gồm 4 file văn bản, không có hook hay script. Mình đọc toàn bộ để biết nó làm gì trước khi cài.

**Claude:**

Plugin chỉ là hướng dẫn dạng Markdown: không có hook, không có script, không gọi mạng. Mình cài ở phạm vi user (dùng cho máy Ngọc, không ghi vào repo).

**Claude:**

Cài xong. Mình cập nhật checklist và memory.

**Claude:**

Mình đã cài skill của Trail of Bits. Phần `semgrep login` để sau.

**Plugin `vulnerability-triage-brocards` (bản 0.1.3):**
- **Đã kiểm tra trước khi cài:** Plugin chỉ có 4 file Markdown hướng dẫn (manifest, README, SKILL.md, tài liệu tham khảo). Không có hook, không có script, không gọi mạng.
- **Cách hoạt động:** Mỗi finding được kiểm qua 7 câu hỏi, ví dụ "có kịch bản tấn công không?", "đoạn code đó có thật sự được gọi không?". Kết quả là **ACCEPT / DISMISS / NEEDS-MORE-INFO**, khớp 3 nhãn của Activity.
- **Cài ở phạm vi user:** Chỉ có trên máy Ngọc, không ghi gì vào repo nên không cần commit.
- **Lưu ý:** Skill chỉ có hiệu lực từ **phiên Claude Code mới**. Sáng mai Ngọc mở phiên mới là dùng được.
- **Bắt buộc ghi công:** Trail of Bits, license CC-BY-SA-4.0, ghi trong References và AI declaration. Mình đã lưu vào memory để lúc viết không quên.
- **Không cài `fp-check`:** Plugin này quá nặng cho Lần 2.

**Checklist đã cập nhật theo nguyên tắc "Lần 2 làm đúng 90%":**
- Khối 07:30: Chạy brocards đã chuyển vào phần **Chốt**. Lý do: Ngọc đã quyết cài, và mình chạy được ngay trong Claude Code.
- ChatGPT/Gemini vẫn để ở **Nếu kịp**, vì Ngọc phải tự chạy tay.
- Thêm mục mới ở cuối checklist: **"Để sau Lần 2 (10% cải thiện)"**, gồm `semgrep login`, `fp-check` và các việc "Nếu kịp" bị bỏ trong ngày.
- Memory cũng đã ghi: Lần 2 chỉ làm phần Chốt, phần nâng cấp để cho bản cuối Tuần 12.

**Commit trước khi ngủ** (lệnh lần trước, chưa thấy commit):
```
git add admin/seminar/Lan2/Checklist.md admin/weekly/W05/README.md
git commit -m "[admin] fix Saturday date and drop week-5 weekly submission"
```

Ngọc nghỉ đi nhé. Theo lịch, 07:30 sáng mai mình bắt đầu khối B: AI triage 13 finding bằng prompt template và skill brocards.

### Prompt 2.15 (00:17 23/10/2026)

```text
Nhưng những phần chốt có đủ để tính 90% không? Hay chưa tính được và đợi các thành viên khác làm nữa?
```

**Claude:**

Mình kiểm tra lại tiến độ thực tế của An và Hương trên remote trước khi trả lời.

**Claude:**

Câu trả lời ngắn: **Phần Chốt của Ngọc là cần, nhưng chưa đủ 90%.** Gói Lần 2 là 90% của **cả seminar**, và một số phần cốt lõi nhất của đề T09 thuộc An và Hương.

**Tình trạng thực tế** (mình vừa `git fetch`): Từ sau W04 chưa có commit mới nào của An (lần cuối 15/10) hay Hương (lần cuối 16/10). Những gì hai bạn đang có là kết quả quét và triage tiếng Việt từ W04.

**Mỗi phần của gói 90% do ai làm**
| Phần | Vai trò trong đề | Ai làm | Có trong Chốt của Ngọc? |
| --- | --- | --- | --- |
| Slide, Activity Worksheet, AI triage | Activity 20%, AI pairing | Ngọc | ✅ Có |
| User_Guide: Intro, AI, A06/A09/SSRF, Failure Modes, References | User guide 20% (khoảng nửa) | Ngọc | ✅ Có |
| Contribution, git log, AI declaration | Bắt buộc trong gói | Ngọc (22h) | ✅ Có, cần ghi chú W05 của 2 bạn |
| **PoC SQLi + XSS tái hiện thật**, fix AI vs fix thật | **"The bar" của T09**: Exploit tái hiện được cho ≥ 2 finding | An | ❌ Chưa có gì |
| User_Guide phần Semgrep (cài, quét đầu, custom rule, A05, A10) | User guide 20% (nửa còn lại) | An | ❌ Mới có nháp triage W04 |
| User_Guide phần EShop + ZAP + A01 | như trên | Hương | ❌ Mới có nháp triage W04 |
| **Video demo 5–8'** (+ file link) | Live demo 15%, bắt buộc trong gói | Hương | ❌ Chưa có. Lại phụ thuộc PoC của An |
| Record & Playback / Data-driven / Checkpoints | Yêu cầu chung của môn | **Chưa ai nhận** | ❌ Lỗ hổng phân công |

Nếu chỉ có phần của Ngọc, gói nộp sẽ thiếu PoC và thiếu video. Đây là hai thứ đề T09 coi là thước đo chính, nên không thể tính là 90%.

**Mình đề xuất**
1. **Ngọc nhắn An và Hương sáng nay** để chốt hai bạn giao gì và giao lúc mấy giờ. Mốc phải sớm hơn 22h, vì video cần PoC và mình cần thời gian ghép. Ví dụ: An xong PoC trước 14h, Hương có link video trước 20h. Mình soạn sẵn tin nhắn được.
2. **Nhận luôn phần Record & Playback / Data-driven / Checkpoints.** Phần này hợp với ZAP nhất:
   - Record & Playback: Ghi request qua proxy rồi phát lại.
   - Data-driven: Fuzzer với danh sách payload.
   - Checkpoints: Kiểm tra alert hoặc response.

   Có thể giao cho Hương. Nếu không, mình viết phần lý thuyết và Ngọc chạy demo.
3. **Phương án dự phòng (Ngọc quyết):** Nếu tới giờ hẹn mà phần của hai bạn chưa có, mình chuyển triage W04 của hai bạn thành các mục tiếng Anh trong User_Guide, ghi rõ người làm gốc. Còn PoC và video thì mình **không làm thay** được, vì phải đúng là việc của người được phân công và phải khớp với file Contribution.

**Nhắc thêm:** Commit `7ea4565` (log W04) và các commit sau đó **chưa push** (origin/main đang dừng ở `4b501a4`). Ngọc nhớ `git push` sau khi commit.

Ngọc có muốn mình soạn tin nhắn cho An và Hương không?

### Prompt 2.16 (00:22 23/10/2026)

```text
Tôi đã nhắn và git push rồi. Checklist giúp tôi những thứ đã xong. Tiện thể thì ngày mai 8h30 tôi mới bắt đầu được nên bạn cần cân đong lại những gì nếu cần (nếu không kịp thì tôi gắng thêm xíu nữa trước khi ngủ)
```

**Claude:**

Giờ mình tạo file input. File chỉ gồm output Semgrep và code thật tại vị trí được báo, **không kèm nhãn** mình đã triage.

**Claude:**

Subagent đang chạy ngầm. Có kết quả, mình sẽ lưu nguyên văn và so với bản triage tay.

**Checklist đã cập nhật** ([draft/Checklist_Ngoc.md](draft/Checklist_Ngoc.md)):
- **Đã xong:** Nơi làm việc, script log, quét Semgrep + triage, bỏ dấu cấm, sửa ngày thứ Bảy, bỏ nộp Weekly W05, cài plugin brocards, dời `semgrep login`, commit + push (`15f2db3`), nhắn An và Hương.
- **Tối nay (mình làm):**
  - Đã tạo [scripts/ai_triage/semgrep_13_findings_input.md](scripts/ai_triage/semgrep_13_findings_input.md): 13 finding kèm code thật, không kèm nhãn.
  - Đang chạy Prompt A.
- **Ngày mai, bắt đầu 08:30:**

| Giờ | Việc |
| --- | --- |
| 08:30–10:00 | **B.** Review kết quả AI + chạy brocards (mở phiên mới) |
| 10:00–12:00 | **C.** Activity Worksheet |
| 12:00–12:45 | Nghỉ trưa (rút còn 45') |
| 12:45–15:00 | **D.** A06 / A09 / SSRF |
| 15:00–17:30 | **E.** User_Guide |
| 17:30–18:15 | Nghỉ tối (rút còn 45') |
| 18:15–20:15 | **F.** Slide |
| 20:15–22:00 | Ghép và rà |
| **22:00–23:15** | **Tổng hợp (không lùi)** |
| 23:15–23:45 | Nộp |

- **Cách bù 1 tiếng:** Mỗi lần nghỉ rút 15 phút, và phần chuẩn bị khối B mình làm ngay tối nay. Ngọc **không cần thức thêm**.
- Mình cũng thêm một dòng nhắc ở đầu checklist: Phần 90% còn phụ thuộc PoC và các mục Semgrep của An, video và các mục ZAP của Hương. Riêng Record & Playback / Data-driven / Checkpoints vẫn chưa có người nhận.

Ngọc cứ đi ngủ. Kết quả AI triage sẽ có sẵn trong phiên này để sáng mai Ngọc review.

**Claude:**

Subagent đã trả kết quả. Trước khi lưu, mình kiểm chứng những nhận định mới mà AI đưa ra ngoài bản triage tay.

**Claude:**

Mình kiểm tra lại thì thấy mình ghi sai số dòng: Câu truy vấn của route đăng nhập nằm ở dòng **35**, không phải 34. Mình sửa lại.

**Claude:**

Mình đã xong phần chuẩn bị khối B tối nay. Sáng mai Ngọc chỉ cần review.

**Kết quả lần chạy AI triage đầu tiên** (lưu ở [scripts/ai_triage/promptA_claude_output.md](scripts/ai_triage/promptA_claude_output.md)):
- **Cách chạy:** Prompt A của nhóm, model `claude-opus-5-5`, trong một subagent có context sạch. Input chỉ gồm 13 finding kèm code, không có nhãn của mình. Mình đã đọc lại transcript của subagent: Nó **không đọc file nào**, nên không thể thấy bản triage tay.
- **Khớp với triage tay 12/13 finding.** Lệch duy nhất ở **F5** (chỗ so mật khẩu): Mình gán "need more info", AI gán "real nhưng khó khai thác". Nhưng cả hai cùng chỉ ra lỗi thật ở đó là mật khẩu lưu dạng rõ. Thẻ này rất hợp để cả lớp thảo luận trong Activity.
- **AI còn nêu thêm 3 điểm ngoài rule.** Mình đã kiểm tra trong code, cả 3 đều đúng:
  - Token JWT không có `expiresIn` (STT 50 trong bảng gộp).
  - Response đăng nhập trả cả dòng user lấy từ `SELECT *` (STT 5).
  - Mã reset bị trả thẳng trong response.
- **Không thấy dữ kiện bịa:** Các mã CWE và nhãn OWASP 2025 đều đúng.
- **Một lỗi mình đã sửa:** Trong bảng so sánh, mình ghi nhầm số dòng (34) cho câu truy vấn đăng nhập. Kiểm tra lại thì đúng là dòng 35, đã sửa.

**Còn một ô Ngọc cần điền:** Dòng "Plan" trong file output (Ngọc đang dùng gói Claude nào).

**Lệnh commit** (đã kiểm `git status`, chỉ có thư mục mới này):
```
git add scripts/ai_triage/
git commit -m "[ai] add Semgrep triage input and first Claude Prompt A run with comparison"
git push
```

Checklist đã cập nhật. Sáng mai 08:30, khối B chỉ còn: review file trên, mở phiên mới để chạy skill brocards, rồi hoàn thiện prompt template. Ngọc ngủ ngon nhé.

### Prompt 2.17 (08:42 23/10/2026)

```text
Mình phải tạo nhánh phù hợp rồi mới commit theo quy định chứ, đúng không?
```

**Claude:**

Mình mở CONTRIBUTING.md để đối chiếu quy định cho đúng.

**Claude:**

Mình đã ghi quy tắc vào memory. Từ giờ, lệnh nào mình đưa cho phần việc trong phân công cũng sẽ đủ các bước: đổi sang đúng nhánh, cập nhật nhánh từ `main`, add, commit, push, rồi mở PR. Mình cũng sẽ nhắc PR phải được merge trước giờ đóng gói.

Nhân tiện: Skill `vulnerability-triage-brocards` đã có trong danh sách skill của phiên này. Sáng mai mình chạy được luôn, không cần mở phiên mới.

### Prompt 2.18 (08:45 23/10/2026)

```text
Đưa tôi lệnh để tạo nhánh và commit.
```

**Claude:**

Nhánh `ngoc/ai` **đã có sẵn** cả trên máy lẫn GitHub, nên không cần tạo mới, chỉ cần cập nhật nó theo `main`. Mình đã kiểm tra: Ngọc đang ở `main`, chỉ có thư mục `scripts/ai_triage/` là mới, và `ngoc/ai` cập nhật kiểu fast-forward được.

```
git checkout ngoc/ai
git merge --ff-only main
git add scripts/ai_triage/
git commit -m "[ai] add Semgrep triage input and first Claude Prompt A run with comparison"
git push
```

Sau đó lên GitHub mở **Pull Request `ngoc/ai` → `main`** và nhờ An hoặc Hương duyệt.

Xong thì Ngọc nhớ chạy `git checkout main` để quay lại nhánh chính.

### Prompt 2.19 (08:46 23/10/2026)

```text
Làm nhiêu đó đã mở PR à? Nhánh đó không làm gì nữa sao? Chúng ta sẽ mở PR khi nhánh đó không commit gì nữa để người review cho tiện thay vì review lắt nhắt.
```

**Claude:**

Ngọc nói đúng, mình bảo mở PR ngay là quá sớm. Nhánh `ngoc/ai` ngày mai còn nhận thêm việc ở khối B:
- Kết quả chạy skill brocards.
- Prompt template hoàn chỉnh.
- So sánh ChatGPT/Gemini (nếu kịp).

Tối nay chỉ commit và push để lưu lại. PR mở một lần khi nhánh đã xong.

**Đề xuất lịch mở PR cho ngày mai** (mỗi nhánh một PR, mở khi nhánh không còn việc):

| Nhánh | Chứa gì | Mở PR lúc |
| --- | --- | --- |
| `ngoc/ai` | AI triage, brocards, prompt template, so sánh agent | Hết khối B (~10:00) |
| `ngoc/design` | A06 / A09 / SSRF: PoC, ghi chú kiểm chứng | Hết khối D (~15:00) |
| `ngoc/report` | Activity Worksheet, User_Guide, slide | **Chậm nhất 20:15** |

**Mốc 20:15 là để An/Hương có thời gian duyệt trước 22h.** Nếu sát giờ mà chưa ai duyệt, Ngọc (là admin) có thể bypass để merge. GitHub sẽ ghi lại lần bypass đó, nên chỉ dùng khi thật cần.

**Lệnh tối nay** (không mở PR):
```
git checkout ngoc/ai
git merge --ff-only main
git add scripts/ai_triage/
git commit -m "[ai] add Semgrep triage input and first Claude Prompt A run with comparison"
git push
git checkout main
```

**Claude:**

Mình đã cập nhật checklist và memory theo cách làm này:
- **Mỗi khối việc trong [draft/Checklist_Ngoc.md](draft/Checklist_Ngoc.md) có thêm dòng "Cuối khối":** Ghi rõ commit vào nhánh nào, và khối nào thì mở PR.
- **Khối 22h:** Thêm bước kiểm tra mọi PR (của Ngọc và của An/Hương) đã merge vào `main` trước khi đóng gói.
- **Memory:** Từ giờ lệnh giữa chừng chỉ gồm commit, push rồi quay về `main`. PR chỉ mở khi nhánh đã xong hẳn.

### Prompt 2.20 (08:49 23/10/2026)

```text
Trong file semgrep_13_findings_input.md sao chỗ ', '!' có highlight vàng vậy?
```

**Claude:**

Đó là lỗi hiển thị của trình xem Markdown, nội dung file vẫn đúng.

**Nguyên nhân:** Dòng Message của F5 và F8 là thông báo nguyên văn của Semgrep:
```
String comparisons using '===', '!==', '!=' and '==' is vulnerable to timing attacks...
```
Một số trình xem Markdown (Markdown Preview Enhanced, Obsidian, Typora…) hiểu cú pháp `==chữ==` là **tô vàng** (highlight). Chuỗi trên có 2 cụm `==` đứng gần nhau: một trong `'==='`, một trong `'!=='`. Phần nằm giữa hai cụm đó là `', '!`, nên nó bị tô vàng.

**Có cần sửa không?** Mình đề xuất **để nguyên**, vì:
- File gốc đúng từng ký tự với thông báo của Semgrep. Đây cũng chính là đoạn đã đưa cho AI ở lần chạy Prompt A, nên file phải giữ đúng như lúc chạy.
- GitHub không có cú pháp `==highlight==`, nên trên repo và khi thầy xem sẽ hiển thị bình thường.

Nếu sau này đưa đoạn này vào User_Guide hay Activity Worksheet (là file người khác đọc và xuất PDF), mình sẽ đặt các toán tử trong dấu code (`` `===` ``) để không trình xem nào hiểu nhầm.

### Prompt 2.21 (08:58 23/10/2026)

```text
Quay về ngoc/ai:
- Tôi quên điền gói Claude đang dùng. Đã điền lại.
- Prompt AI có nhất thiết phải là tiếng Anh không (theo đề á).
```

**Claude:**

Mình đã xem: Ngọc đang ở nhánh `ngoc/ai`, commit tối qua đã có (`0ba26c0`), và dòng Plan vừa điền là `Claude Opus 5.5 High`.

**Về dòng Plan, có chỗ cần làm rõ:** "Opus 5.5" là **model**, đã có ở dòng Agent. Còn "High" nhiều khả năng là **mức effort** (độ suy nghĩ) đang chọn trong Claude Code. Dòng Plan cần ghi **gói đăng ký**, ví dụ Free / Pro / Max / Team, hoặc API trả theo lượt. Prompt template yêu cầu ghi gói vì kết quả so sánh agent phụ thuộc vào gói đang dùng.

Ngọc kiểm tra gói ở claude.ai → Settings → Billing, hoặc gõ `/status` trong Claude Code. Sau đó có thể ghi kiểu `Claude Max (trả phí), effort High`. Nếu Ngọc gửi mình tên gói, mình sửa luôn.

**Prompt AI có bắt buộc tiếng Anh không? Không**
Mình đã đối chiếu lại đề:
- **Seminar_Guide** chỉ bắt buộc tiếng Anh cho 3 thứ: **User_Guide.md**, **thuyết minh video** và **Final_Reflection.md**.
- **Đề T09** và **yêu cầu seminar chung** không nói gì về ngôn ngữ của prompt.

Tuy vậy, mình khuyên **giữ tiếng Anh** vì 3 lý do:
1. Prompt sẽ được trích vào User_Guide §4.4, mà User_Guide bắt buộc tiếng Anh. Viết sẵn tiếng Anh thì không phải dịch, và tránh trường hợp bản dịch lệch với prompt đã chạy thật.
2. Lần chạy Prompt A tối qua dùng bản tiếng Anh. Nếu đổi ngôn ngữ thì ChatGPT/Gemini và brocards sẽ không còn chạy **cùng prompt**, và phép so sánh agent mất công bằng.
3. Thông báo của Semgrep, tên rule và CWE đều bằng tiếng Anh. Prompt cùng ngôn ngữ thì đọc liền mạch hơn.

Nếu muốn dễ dùng cho các bạn trong lớp, có thể thêm một dòng tóm tắt tiếng Việt trên mỗi prompt trong template. Nội dung prompt chạy thật vẫn giữ tiếng Anh.

**Lệnh commit** (sau khi chốt dòng Plan):
```
git add scripts/ai_triage/promptA_claude_output.md
git commit -m "[ai] record Claude plan for Prompt A run"
git push
```
Lệnh này chạy trên nhánh `ngoc/ai`. Chưa mở PR.

### Prompt 2.22 (09:00 23/10/2026)

```text
- Thêm một dòng tóm tắt trên mỗi prompt đi.
- Tôi đã bổ sung plan.
```

**Claude:**

Dòng Plan đã điền xong. Mình thêm dòng tóm tắt tiếng Việt **bên ngoài** khối prompt, đặt ngay dưới dòng "When", để nội dung prompt đã chạy thật giữ nguyên.

**Claude:**

Đã thêm **dòng "Tóm tắt (VI)"** cho cả 4 prompt trong [scripts/ai_prompt_template.md](scripts/ai_prompt_template.md), đặt ngay dưới dòng "When". Nội dung trong các khối prompt không đổi chữ nào, nên lần chạy Prompt A tối qua vẫn khớp với template.

| Prompt | Tóm tắt (VI) |
| --- | --- |
| A Triage | Đưa output Semgrep/ZAP kèm code. AI gán nhãn REAL / FALSE POSITIVE / NEED MORE INFO, nêu lý do có trích code và việc người phải kiểm lại. |
| B PoC | Với finding đã xác nhận thật, AI viết nháp PoC tối thiểu (curl, response khi còn lỗi và khi đã sửa), không dùng payload phá hoại. |
| C Fix | AI đề xuất bản sửa dạng diff, giải thích vì sao sửa đúng gốc, cái gì có thể hỏng, cách test lại. Sau đó so với bản sửa thật. |
| D Business logic | Đưa yêu cầu chức năng (FR) và code. AI kiểm từng quy tắc có được ép buộc không, chỉ ra cách lạm dụng và giá trị nào đang tin client. |

Dòng Plan Ngọc điền (`Claude Max (trả phí), effort High`) đã ghi đủ cả gói lẫn mức effort.

**Lệnh commit** (Ngọc đang ở `ngoc/ai`, 2 commit vì là 2 việc khác nhau, chưa mở PR):
```
git add scripts/ai_triage/promptA_claude_output.md
git commit -m "[ai] record Claude plan for Prompt A run"

git add scripts/ai_prompt_template.md
git commit -m "[ai] add Vietnamese summary line for each prompt"

git push
git checkout main
```

### Prompt 2.23 (09:03 23/10/2026)

```text
Cập nhật trạng thái checklist và sang bước tiếp theo đi.
```

**Claude:**

Subagent brocards vẫn đang chạy. Có kết quả, mình kiểm tra transcript (xem nó có đọc file nào ngoài quy định không) rồi mới lưu.

**Đã chuẩn bị cho phần ChatGPT/Gemini** (phần "Nếu kịp"): [draft/promptA_paste_chatgpt_gemini.txt](draft/promptA_paste_chatgpt_gemini.txt) chứa **nguyên văn từng chữ** mà Claude đã nhận ở lần chạy Prompt A. Ngọc chỉ cần mở một cuộc chat mới trên mỗi bên, dán toàn bộ file vào, rồi chụp màn hình câu trả lời và ghi lại model + gói.

**Ngọc cần làm một việc:** Các file trong `scripts/` thuộc nhánh `ngoc/ai`, nên trước khi mình sửa tiếp prompt template và lưu kết quả brocards, Ngọc chạy:
```
git push origin ngoc/ai
git checkout ngoc/ai
```
Lệnh đầu đẩy 2 commit tối qua chưa lên GitHub. Lệnh sau chuyển sang nhánh để mình ghi file đúng chỗ.

**Claude:**

Subagent đã trả kết quả brocards. Mình kiểm tra transcript xem nó có làm đúng quy tắc không (chỉ dùng Skill và đọc một file input), rồi kiểm chứng các nhận định mới của nó trong code.

**Claude:**

Mình đã chạy xong skill **brocards** và kiểm tra lại. Subagent chỉ nạp skill và đọc đúng file input, không đọc file nào khác.

**Kết quả so với 2 cách còn lại:**

| | Nhãn tay | Prompt A (template nhóm) | Brocards (skill Trail of Bits) |
| --- | --- | --- | --- |
| Khớp nhãn tay | | 12/13 | 11/13 |
| F5 (so mật khẩu) | need more info | real, khó khai thác | DISMISS |
| F7 (mã reset yếu) | real | real | NEEDS-MORE-INFO |
| Thời gian | | ~52 giây | ~111 giây |

**Hai phát hiện dùng được cho Failure Modes và Activity:**
1. **F5 nhận 3 nhãn khác nhau** từ 3 cách triage, dù cả 3 đều chỉ ra lỗi thật là mật khẩu lưu dạng rõ. Đây là thẻ thảo luận tốt nhất cho Activity.
2. **F7: Skill trả "cần thêm thông tin" vì input thiếu đoạn code trả token trong response** (`server.js:78–81`). Từ đó rút ra một failure mode: AI triage chỉ tốt bằng ngữ cảnh được đưa vào.

Ngoài ra, skill nêu thêm "đăng nhập có cơ chế khóa tài khoản". Mình đã kiểm tra trong code, đúng ở `server.js:54–58`.

**Đang chờ Ngọc:** File kết quả đã soạn xong nhưng phải lưu vào `scripts/ai_triage/` trên nhánh `ngoc/ai`. Ngọc đang ở `main`, và 2 commit tối qua vẫn chưa lên GitHub (mình vừa kiểm tra lại). Ngọc chạy giúp:
```
git push origin ngoc/ai
git checkout ngoc/ai
```
Xong báo mình. Mình sẽ chép file kết quả brocards, lưu nguyên văn prompt đã gửi Claude (để ChatGPT/Gemini chạy đúng từng chữ), rồi hoàn thiện prompt template. Khi đó khối B coi như xong, đúng giờ 10:00.

### Prompt 2.24 (09:17 23/10/2026)

```text
Tôi đã push rồi.
Tiếp tục phần bạn đi.
```

**Claude:**

Ngọc đã ở `ngoc/ai`, 2 commit đã lên GitHub. Mình chép file kết quả brocards, lưu nguyên văn prompt, rồi hoàn thiện template.

**Claude:**

Script sinh lại file input **giống hệt từng byte**. Giờ mình hoàn thiện template. Mình đọc phần còn lại để sửa cho đúng chỗ.

**Claude:**

Mình bổ sung một dòng trong file kết quả Prompt A cho minh bạch: Văn bản thực sự gửi Claude có thêm câu mở đầu và phần finding được gộp gọn hơn.

**Claude:**

Đồng hồ máy đang là **09:19**, mà mình vừa ghi "09:45" vào checklist và ghi giờ chạy brocards theo ước đoán. Mình lấy giờ chính xác từ transcript để sửa.

**Claude:**

Hai mốc giờ mình ghi trước đó đều sai: Prompt A chạy lúc **00:24** (mình ghi 01:10), brocards chạy lúc **09:08** (mình ghi 09:20). Mình sửa ở cả 4 file.

**Claude:**

Khối B gần xong, sớm hơn mốc 10:00 khoảng nửa tiếng. Những gì đã làm trên nhánh `ngoc/ai`:

| File | Nội dung |
| --- | --- |
| [scripts/ai_triage/brocards_claude_output.md](scripts/ai_triage/brocards_claude_output.md) | Kết quả skill brocards nguyên văn, kèm bảng so 3 cách triage (tay, Prompt A, brocards) và phần kiểm chứng |
| [scripts/ai_triage/promptA_sent_verbatim.txt](scripts/ai_triage/promptA_sent_verbatim.txt) | Nguyên văn từng chữ đã gửi Claude. ChatGPT/Gemini phải dùng đúng file này |
| [scripts/ai_triage/build_semgrep_input.py](scripts/ai_triage/build_semgrep_input.py) | Script tạo file input từ JSON của Semgrep. Đã kiểm tra: sinh lại **đúng từng byte** file input đã dùng |
| [scripts/ai_prompt_template.md](scripts/ai_prompt_template.md) | Lên **Draft 0.2, hết TODO**: Tên trường thật của Semgrep/ZAP (đã đối chiếu output thật), nhật ký 2 lần chạy, bảng so sánh agent, các rủi ro đã quan sát được. Prompt B/C/D ghi rõ là **chưa chạy**, người phụ trách và kế hoạch |

**Hai lỗi mình đã tự sửa:**
- **Giờ chạy:** Lấy lại từ transcript thì Prompt A chạy lúc **00:24** (mình ghi 01:10), brocards lúc **09:08** (mình ghi 09:20). Đã sửa ở cả 4 file.
- **File kết quả Prompt A:** Thêm dòng ghi rõ văn bản thật sự gửi Claude có thêm câu mở đầu, và phần finding được gộp gọn hơn (nội dung không đổi).

**Lệnh commit** (Ngọc đang ở `ngoc/ai`, 4 commit theo 4 việc):
```
git add scripts/ai_triage/brocards_claude_output.md
git commit -m "[ai] add brocards skill triage run on 13 Semgrep findings"

git add scripts/ai_triage/promptA_sent_verbatim.txt scripts/ai_triage/promptA_claude_output.md
git commit -m "[ai] save exact Prompt A text and fix run time"

git add scripts/ai_triage/build_semgrep_input.py
git commit -m "[ai] add script to build Semgrep triage input"

git add scripts/ai_prompt_template.md
git commit -m "[ai] fill prompt template with real field names and first run results"

git push
```

**Phần Chốt còn lại của khối B, Ngọc làm:** Đọc lại [scripts/ai_triage/promptA_claude_output.md](scripts/ai_triage/promptA_claude_output.md) mục 2 (bảng so sánh), xem Ngọc có đồng ý với các nhận xét không.

**Ngọc chọn một trong hai:**
- **(a) Làm phần "Nếu kịp" ngay** (khoảng 15–20'): Dán [scripts/ai_triage/promptA_sent_verbatim.txt](scripts/ai_triage/promptA_sent_verbatim.txt) vào chat mới của ChatGPT và Gemini, chụp màn hình, gửi mình câu trả lời kèm model và gói. Mình điền vào bảng rồi mới mở PR.
- **(b) Bỏ ChatGPT/Gemini cho Lần 2** (đưa vào phần 10% cải thiện), mở PR `ngoc/ai` → `main` ngay sau khi push, rồi sang khối C (Activity Worksheet).

Mình nghiêng về **(a)**, vì đang dư khoảng 30' và phần so sánh agent là cam kết của Ngọc trong bảng phân công.

### Prompt 2.25 (09:36 23/10/2026)

```text
a. Phải chụp màn hình sao? Tôi gửi bạn nguyên output của nó được không?
```

**Claude:**

Được, Ngọc cứ gửi **nguyên văn output**. Đó là phần dữ liệu chính để mình so sánh.

Ảnh chụp màn hình chỉ dùng làm **bằng chứng** rằng câu trả lời đúng là của ChatGPT/Gemini, với model đó và gói đó, vì một đoạn text dán vào thì người khác không kiểm được nguồn gốc. Có cách thay ảnh mà dễ kiểm chứng hơn:

- **Link chia sẻ của cuộc chat:** ChatGPT có nút Share, Gemini có Share → Create public link. Thầy bấm vào xem được cuộc chat thật, kể cả prompt.
- Nếu không muốn để link công khai thì chụp **1 ảnh** thấy tên model ở đầu cuộc chat là đủ, không cần chụp cả câu trả lời.

**Cho mỗi agent, Ngọc gửi mình:**
1. Toàn bộ output (copy nguyên văn).
2. Link chia sẻ, hoặc 1 ảnh có tên model.
3. Tên model hiển thị trong giao diện và gói đang dùng.
4. Thời gian trả lời, ước chừng cũng được.

**Để so sánh công bằng với Claude:**
- **Mở chat mới.** Với ChatGPT nên dùng **Temporary Chat** (hoặc tắt Memory), để các cuộc chat cũ không ảnh hưởng kết quả.
- **Dán nguyên** nội dung [scripts/ai_triage/promptA_sent_verbatim.txt](scripts/ai_triage/promptA_sent_verbatim.txt), không sửa chữ nào.
- **Không bật** web search hay deep research.
- Chỉ gửi một lần, không hỏi thêm. Nếu đã lỡ hỏi thêm thì báo mình để ghi chú lại.

Nhận được output, mình sẽ lưu thành `promptA_chatgpt_output.md` và `promptA_gemini_output.md`, so từng finding với nhãn tay, kiểm tra có bịa số dòng hay CWE không, rồi điền vào bảng so sánh trong template.

### Prompt 2.26 (09:51 23/10/2026)

```text
Gemini 3.1 pro High (plan plus): https://share.gemini.google/EFrDKbbcr5Dp
Gemini 4 argon High (plan pro): https://share.gemini.google/yRwoKv4MoKXe
Chat gpt 6 High (plan plus): https://chatgpt.com/share/6adacb4e-8ea8-83ec-9ad5-dcd4dac33fda
Chat gpt có bật suy luận (plan free) (không thấy model tên gì, chỉ có cho bật tắt suy luận): https://chatgpt.com/share/6adacb63-721c-83ec-b664-8d5a1417ab82

Bạn có cần tôi gửi nguyên nội dung của từng chat không? Vì tôi có khá nhiều gói nên tôi quyết định so sánh thử luôn với phiên bản cho cả người có gói và không có gói (riêng gemini vì sinh viên được tặng 1 năm plus nên tôi so plus và pro thôi, không so bản free)
```

**Claude:**

Mình thử đọc trực tiếp 4 link chia sẻ. Nếu đọc được thì Ngọc không cần dán nội dung, và nội dung mình lấy về cũng chính là bản công khai mà thầy sẽ xem.

**Claude:**

Bốn file nằm trong [draft/ai_outputs/](draft/ai_outputs/):

| File | Dán output của |
| --- | --- |
| `gemini-3.1-pro_plus.md` | Gemini 3.1 Pro, High (gói Plus) |
| `gemini-4-argon_pro.md` | Gemini 4 Argon, High (gói Pro) |
| `chatgpt-6_plus.md` | ChatGPT 6, High (gói Plus) |
| `chatgpt-free_reasoning.md` | ChatGPT gói Free, bật suy luận |

**Cách copy cho đúng định dạng:** Bấm nút **Copy** ngay dưới câu trả lời (ChatGPT và Gemini đều có), không bôi đen bằng chuột. Nút Copy cho ra Markdown nguyên bản, còn bôi đen thì bảng dễ bị vỡ. Dán xong Ngọc báo mình là được.

Ý tưởng so sánh thêm theo gói (Free / Plus / Pro) rất hay, vì trả lời thẳng câu hỏi "sinh viên dùng bản miễn phí có đủ không". Bảng so sánh sẽ có **6 cột**: Claude (Prompt A), Claude + brocards, và 4 bản trên. Mỗi cột ghi đúng tên model như giao diện hiển thị và gói Ngọc dùng. Riêng ChatGPT Free, mình ghi là "model không hiển thị, bật suy luận".

Khi nhận được output, mình sẽ kiểm tra các điểm sau, giống như đã làm với Claude:
- **Khớp nhãn tay bao nhiêu trên 13 finding.**
- **Có bịa dữ kiện không:** Số dòng không có trong input, CWE sai nghĩa, nhãn OWASP 2025 sai.
- **Có dữ kiện mới nào phải đối chiếu lại code không.**

### Prompt 2.27 (09:55 23/10/2026)

```text
- Tôi đã dán xong, bạn có thể kiểm tra.
- Nhãn tay là do chính tôi gắn hay do công cụ gắn? Và bạn có chắc là nhãn tay có đúng không? Bởi vì nếu đem so sánh, chúng ta phải có nguồn chuẩn, nhưng tiêu chuẩn nào biết rằng nguồn đó là chuẩn? Căn cứ ở đâu?
```

**Claude:**

Câu hỏi thứ hai quan trọng hơn, mình trả lời nó trước, vì nó quyết định cách chấm 4 output. Mình kiểm tra 2 nguồn có thể dùng làm căn cứ: tài liệu của chính EShop, và chuẩn phân loại cảnh báo SAST đã được công nhận.

**Claude:**

Kết quả tìm kiếm nhắc tới bộ tiêu chí phân loại của NIST SATE. Mình mở tài liệu gốc để kiểm chứng định nghĩa chính xác, không dựa vào bản tóm tắt.

**Claude:**

Trang NIST trả về file PDF và đã lưu về máy. Mình trích chữ từ PDF bằng Python để đọc nguyên văn định nghĩa.

**Claude:**

Hai câu hỏi của Ngọc chạm đúng điểm yếu của cách mình đang làm. Mình trả lời thẳng.

**1. "Nhãn tay" do ai gắn? Do mình (Claude), không phải Ngọc, cũng không phải công cụ**
Mình gọi là "nhãn tay" là **sai tên**. 13 nhãn đó do mình đề xuất trong phiên này. Mình có đọc code để kiểm, nhưng đó vẫn là phán đoán của một AI, và **Ngọc chưa duyệt**. Thêm nữa, dùng nhãn do Claude gắn để chấm điểm Claude là **vòng tròn**: Claude được lợi khi so. Con số "Claude khớp 12/13" vì thế chưa có giá trị làm căn cứ.

**2. Nhãn đó có chắc đúng không? Chỉ một phần**
| Nhóm | Finding | Mức chắc chắn |
| --- | --- | --- |
| Có bằng chứng trực tiếp trong code | F4, F6, F7, F9, F10, F12, F8 | Cao: dòng code tự chứng minh (khóa ghi cứng, chuỗi SQL ghép từ `req.query`, `token == null` không so bí mật) |
| Phụ thuộc vào **định nghĩa** "real" là gì | F1, F2 (báo lệch vị trí), F3 (CSRF), F5 (timing), F11, F13 (localhost) | Thấp: Đổi định nghĩa là đổi nhãn |

**3. Căn cứ ở đâu? Có một chuẩn đã được công nhận**
**NIST SP 500-297, "Report on the Static Analysis Tool Exposition (SATE) IV"**, mục 2.9. Đây là báo cáo của Viện Tiêu chuẩn và Công nghệ Mỹ khi chấm cảnh báo của nhiều công cụ SAST. Mình đã tải PDF gốc và đọc nguyên văn. NIST viết rằng **phân loại đúng/sai nhị phân là không đủ**, và dùng 5 loại:

| Loại của NIST (nguyên văn) | Ý nghĩa | Quy về 3 nhãn của Activity |
| --- | --- | --- |
| True security weakness | Điểm yếu liên quan bảo mật | real |
| True quality weakness | Code kém, có thể không tới được hoặc không liên quan bảo mật | real (ghi chú "chất lượng") |
| **True but insignificant weakness** | Đúng nhưng không đáng xử lý, ví dụ chỉ gây hại trong tình huống "unlikely" hoặc "local (not caused by an external person)" | **Không có nhãn tương ứng** |
| Weakness status unknown | "Unable to determine correctness" | need more info |
| Not a weakness (false) | "An invalid conclusion about the code" | false positive |

NIST cũng cho quy tắc quyết định. Ví dụ, đánh **false** khi "path is clearly infeasible", "sink is never a problem", hoặc "tool is confused about use of a variable".

**Điểm mấu chốt:** Bộ 3 nhãn của đề **không có chỗ cho "đúng nhưng không đáng kể"**. Theo NIST, F5 (timing khi so mật khẩu) và F13 (HTTP tới localhost) rơi vào đúng loại này. Đây chính là những finding mà các AI và mình bất đồng.

**4. Mình đề xuất dựng "nhãn tham chiếu" có căn cứ**
1. **Mỗi finding ghi:** Loại theo NIST, nhãn quy đổi, **bằng chứng** (dòng code, kết quả grep, hoặc PoC khi có), và quy tắc NIST đã áp dụng.
2. **Ngọc duyệt từng dòng.** Nhãn chỉ thành chuẩn sau khi người duyệt. Nếu An hoặc Hương gắn nhãn độc lập được thì càng tốt (để dành cho phần 10% cải thiện).
3. **Khi báo cáo, ghi "mức đồng thuận với nhãn tham chiếu"**, không ghi "độ chính xác", và nói rõ nhãn được dựng thế nào.
4. **Bảng này dùng luôn làm đáp án của Activity Worksheet**, nên công dựng nó không phí, vì nó là việc chính của khối C.

**Ngọc cần chốt một quy tắc trước khi mình dựng bảng:** Finding loại **"true but insignificant"** quy về nhãn nào?
- **(a)** Quy về false positive, với lý do "không đáng báo lên".
- **(b)** Giữ riêng là **"mơ hồ theo định nghĩa"**: Không tính vào điểm so sánh AI, và đưa vào Activity như thẻ thảo luận, chấp nhận cả hai đáp án nếu có lý do đúng.

Mình khuyên **(b)**, vì NIST tách riêng loại này khỏi "false", và nó cho Activity đúng nội dung "heuristic for spotting false positives" mà đề yêu cầu.

**5. Về 4 output Ngọc vừa dán**
Cả 4 file đều đủ 13 dòng. Mới nhìn sơ bộ thì **cả 4 đều gán F3 (CSRF) là "need more info"**, trong khi Claude gán false positive. F5 thì mỗi bên một nhãn. Mình **chưa chấm điểm**: Phải chờ nhãn tham chiếu được duyệt, nếu không thì lại thành vòng tròn như trên.

Nguồn: [NIST SP 500-297 (DOI 10.6028/NIST.SP.500-297)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.500-297.pdf), mục 2.9.1–2.9.2.

### Prompt 2.28 (10:01 23/10/2026)

```text
Tôi chọn b.
```

**Claude:**

Mình dựng bảng nhãn tham chiếu theo NIST SP 500-297 §2.9 với quy tắc (b). Trước hết kiểm tra trạng thái nhánh.

**Claude:**

Bốn commit trước đã lên GitHub. Mình viết bảng nhãn tham chiếu. Mỗi dòng ghi loại theo NIST, quy tắc áp dụng và bằng chứng mình đã kiểm trong code.

**Claude:**

Mình đã dựng xong bảng nhãn tham chiếu: [scripts/ai_triage/reference_labels.md](scripts/ai_triage/reference_labels.md), chờ Ngọc duyệt.

**Cách dựng:**
- Mỗi finding ghi: loại theo NIST SP 500-297 §2.9, quy tắc NIST đã áp dụng, **bằng chứng có file:dòng** (mình đã kiểm lại trong code), và nhãn quy về 3 nhãn của Activity theo lựa chọn (b).
- Có một đoạn **cảnh báo về tính khách quan**: Bảng do Claude soạn, nên chỉ có giá trị sau khi người duyệt dựa trên bằng chứng.

**Kết quả: 9 real, 2 false positive, 2 mơ hồ theo định nghĩa.** So với bản triage ngày 22/10, có 2 nhãn đổi:

| ID | Trước | Giờ | Lý do theo NIST |
| --- | --- | --- | --- |
| F5 (timing khi so mật khẩu) | need more info | mơ hồ | Đủ code để kết luận nên không phải "unknown". Điểm yếu có thật nhưng chỉ khai thác được trong tình huống "unlikely" (đo thời gian qua mạng, tài khoản bị khóa sau vài lần sai) |
| F13 (HTTP tới localhost) | false positive | mơ hồ | Kết luận của rule là đúng, nên không phải "invalid conclusion". Chỉ là không đáng kể vì "local" |

Như vậy 2 thẻ mà các AI bất đồng nhiều nhất chính là 2 thẻ chuẩn NIST xếp vào loại "đúng nhưng không đáng kể". Chúng được loại khỏi phần chấm điểm và chuyển thành thẻ thảo luận cho Activity.

**Ngọc duyệt thế nào:** Đọc cột "Bằng chứng" của từng dòng, mở file:dòng trong `eshop-sut/` nếu cần, rồi tick ô "Ngọc duyệt". Dòng nào không đồng ý thì ghi lý do để mình sửa. Bốn dòng đáng xem kỹ nhất là **F3, F5, F12, F13**, vì nhãn phụ thuộc vào lập luận nhiều hơn là vào một dòng code.

Duyệt xong, mình sẽ:
1. Chấm 6 cách triage (Claude Prompt A, Claude + brocards, 4 bản Gemini/ChatGPT) trên 11 finding được tính điểm.
2. Chuyển 4 output vào `scripts/ai_triage/`, kèm link chia sẻ, model và gói.
3. Sửa lại số liệu "khớp 12/13, 11/13" trong các file đã commit theo nhãn tham chiếu.

**Về lịch:** Bây giờ là **10:02**, khối B đã quá giờ (đến 10:00). Theo luật chống kéo giờ, khối B được làm thêm tối đa 30 phút, tức đến **10:30**. Sau mốc đó mình mở PR `ngoc/ai` và sang khối C (Activity). Bảng nhãn tham chiếu cũng chính là đáp án của Activity, nên phần Ngọc duyệt cũng là việc của khối C.

### Prompt 2.29 (10:17 23/10/2026)

```text
Phần server.js của eshop-sut ở đâu? Tôi muốn check.
```

**Claude:**

File nằm ở [eshop-sut/backend/server.js](eshop-sut/backend/server.js).

Các dòng cần xem cho từng finding:

| ID | Dòng cần xem |
| --- | --- |
| F1, F2, F4, F6, F9 | [server.js:9](eshop-sut/backend/server.js#L9) (khóa ghi cứng), [:51](eshop-sut/backend/server.js#L51) (ký token), [:105](eshop-sut/backend/server.js#L105) (xác thực token) |
| F3 | Không có trong server.js. Xem [AuthContext.jsx:12](eshop-sut/frontend-web/src/context/AuthContext.jsx#L12) và [:32](eshop-sut/frontend-web/src/context/AuthContext.jsx#L32) (token lưu trong `localStorage`, gửi qua header) |
| F5 | [server.js:46](eshop-sut/backend/server.js#L46) (so mật khẩu), [:54–58](eshop-sut/backend/server.js#L54-L58) (khóa tài khoản), [:23](eshop-sut/backend/server.js#L23) (mật khẩu lưu rõ) |
| F7 | [server.js:72](eshop-sut/backend/server.js#L72) (sinh mã reset), [:78–81](eshop-sut/backend/server.js#L78-L81) (trả mã trong response) |
| F8 | [server.js:103](eshop-sut/backend/server.js#L103) |
| F10 | [server.js:141–145](eshop-sut/backend/server.js#L141-L145) |
| F11, F12, F13 | [backend/test_profile.js:4](eshop-sut/backend/test_profile.js#L4) (khóa), [:6](eshop-sut/backend/test_profile.js#L6) (gọi `http://localhost`) |

Thư mục `eshop-sut/` không nằm trên GitHub vì đã được đưa vào `.gitignore`, nên Ngọc mở bằng VS Code trên máy.

### Prompt 2.30 (10:22 23/10/2026)

```text
real = thấy đủ đường đi trong code (nguồn → chỗ dùng nguy hiểm) và kẻ tấn công từ ngoài tới được. thì tôi sửa thành: Real: Có bằng chứng trong mã nguồn xác nhận điểm yếu bảo mật hoặc chất lượng mà rule cảnh báo. Với các lỗi phụ thuộc luồng dữ liệu, phải chứng minh đường đi và điều kiện khai thác phù hợp. Không bắt buộc phải có PoC hoặc chứng minh đã xảy ra tấn công. Kiểu vậy được không?
```

**Claude:**

Được. Định nghĩa của Ngọc **khớp với NIST hơn** của mình. Định nghĩa cũ của mình đòi "kẻ tấn công từ ngoài tới được", trong khi NIST xếp cả "true quality weakness" (có thể không tới được) vào loại đúng. Nếu giữ định nghĩa cũ thì F12 (khóa nằm trong file test) khó được tính là real, dù nó làm lộ khóa production. Hai ý "không bắt buộc PoC" và "chỉ xét đúng điều rule cảnh báo" cũng chính xác.

Mình đề xuất bổ sung **2 ý** để định nghĩa không mâu thuẫn với phần còn lại của bảng:

1. **Phải loại trường hợp "mơ hồ" trước.** F5 và F13 cũng "có bằng chứng xác nhận điểm yếu mà rule cảnh báo". Nếu không có thứ tự xét, chúng sẽ thành real, trái với quy tắc (b) Ngọc đã chọn.
2. **Vị trí báo được phép lệch hoặc rộng**, miễn đúng là cùng điểm yếu. F1, F2, F11 cần ý này. NIST cũng có bước "associating warnings that refer to the same weakness".

Thêm một sắc thái để khỏi bị hỏi vặn: Đề T09 có câu *"Always pair a static finding with a reproducible PoC before raising"*. Câu đó nói về lúc **báo lỗi cho dev**, không phải lúc **gắn nhãn**. Vì vậy "không bắt buộc PoC" vẫn đúng với đề.

Mình sửa trong file như sau. Các phần Ngọc viết giữ nguyên, phần mình thêm là ý 1 và ý 2:

**Claude:**

Mình đã sửa định nghĩa trong [scripts/ai_triage/reference_labels.md](scripts/ai_triage/reference_labels.md). Phần "Mức bằng chứng yêu cầu" giờ là 4 bước **xét theo thứ tự**:

1. **Mơ hồ theo định nghĩa** (xét trước): Điểm yếu có thật nhưng thuộc loại NIST "true but insignificant".
2. **Real:** Câu chữ của Ngọc giữ nguyên, thêm một câu cho phép vị trí báo lệch hoặc rộng nếu cùng điểm yếu.
3. **False positive:** Như cũ.
4. **Need more info:** Đã xem hết mã nguồn liên quan mà vẫn không kết luận được.

Bên dưới có thêm ghi chú: Câu "pair with a PoC before raising" trong đề áp dụng khi báo lỗi cho dev, không phải khi gắn nhãn.

**Định nghĩa mới không làm đổi nhãn nào.** Mình đã soát lại cả 13 dòng. F12 (khóa trong file test) giờ khớp định nghĩa rõ hơn trước.

Mình thấy Ngọc đã duyệt **F1, F2, F4**. Còn 10 dòng. Khi nào duyệt xong Ngọc báo mình để chấm 6 cách triage.

(Cảnh báo "Unknown word" mà VS Code hiện trong file chỉ là công cụ kiểm tra chính tả tiếng Anh không nhận ra chữ tiếng Việt. Không phải lỗi, bỏ qua được.)

### Prompt 2.31 (10:41 23/10/2026)

```text
Về F5, tôi thấy api/login có nhận pass bên ngoài, lấy pass lưu trong db rồi so sánh trực tiếp (khá nguy hiểm), chưa kể cơ chế khóa chưa đảm bảo an toàn trước các request dôdfng thời. TTôithayas đọc login_attempts bằng db.get rồi cập nhật bằng db.run bất đồng bộ, không có thao tác bảo vệ quá trình này. Dễ có nhiều request cùng đọc trạng thái cũ. Có lẽ chúng ta cần kiểm chứng chỗ này xem thử việc khai thác timing attack có đáng kể hay không. Đừng tin tôi, hãy kiểm chứng.
```

**Claude:**

Ngọc nêu 2 điểm cụ thể. Mình đọc toàn bộ handler `/api/login` để kiểm chứng, không tin suông.

**Claude:**

Mình đã đọc handler. Giờ kiểm 2 điểm Ngọc nêu: mật khẩu có lưu rõ thật không, và chỗ cập nhật `login_attempts` có đúng là không an toàn với request đồng thời không.

**Claude:**

Đã kiểm chứng xong. Cả 2 điểm Ngọc nêu **đều đúng**, và mình đọc kỹ thì chúng còn sắc hơn mình tưởng. Nhưng chúng không phải là lỗi mà rule F5 cảnh báo. Mình tách bạch ra:

**Kiểm chứng**
**1. Mật khẩu lưu rõ, so sánh trực tiếp: đúng.**
- Đăng ký ([server.js:23-24](eshop-sut/backend/server.js#L23-L24)) và seed ([database.js:91](eshop-sut/backend/database.js#L91)) đều ghi thẳng `password`, cột `password TEXT`.
- Grep `bcrypt/argon/scrypt/pbkdf2/createHash/crypto`: không có. `package.json` cũng không có thư viện băm nào.
- Nên [server.js:46](eshop-sut/backend/server.js#L46) `user.password === password` là so hai chuỗi rõ. Đây là lỗi thật, nặng (CWE-256/319).

**2. Cập nhật `login_attempts` có race: đúng, và hậu quả cụ thể hơn.**
- Đọc bằng `db.get` ([:35](eshop-sut/backend/server.js#L35)), tính `newAttempts = user.login_attempts + 2` trong JS ([:54](eshop-sut/backend/server.js#L54)) từ giá trị vừa đọc, rồi ghi bằng `db.run` ([:60](eshop-sut/backend/server.js#L60)). Không transaction, không `UPDATE ... SET login_attempts = login_attempts + 2` nguyên tử.
- Hệ quả rút ra từ code: Nhiều request sai cùng lúc đều đọc `login_attempts = 0`, đều tính ra 2, đều ghi 2. Bộ đếm **kẹt ở 2, không bao giờ chạm 3**, nên khóa tài khoản **không kích hoạt**. Đây là lost-update (CWE-362), lỗi thật.

**Điều này đổi gì cho F5?**
Câu hỏi của Ngọc là: race đó có làm **timing attack** trở nên đáng kể không? Mình trả lời tách làm hai, và nói rõ chỗ mình **không** đo được:

- **F5 là rule `node_timing_attack`**, cảnh báo riêng việc `===` so chuỗi không hằng thời gian (CWE-208): Qua chênh lệch thời gian trả lời, lộ dần số ký tự khớp của mật khẩu.
- Rào cản **chính** khiến timing attack này khó khai thác **không phải** cơ chế khóa, mà là **tín hiệu quá nhỏ so với nhiễu**: Chênh lệch thời gian của phép `===` chuỗi trong JS cỡ dưới micro-giây, trong khi độ trễ mạng dao động cỡ mili-giây. Theo các nghiên cứu về timing attack từ xa, tín hiệu cỡ này nằm ở hoặc dưới ngưỡng khai thác thực tế qua mạng.
- Race của Ngọc **làm yếu đi** lập luận "khóa tài khoản giới hạn số lần thử", nhưng rào cản tín hiệu-nhiễu vẫn còn, độc lập với khóa. Nên **F5 (riêng timing) vẫn là "mơ hồ/không đáng kể"**. Mình **chưa đo thực nghiệm** timing, nên không khẳng định chắc hơn thế; nếu muốn chắc tuyệt đối thì phải dựng thí nghiệm đo, việc đó không đáng cho Lần 2.

**Điểm quan trọng hơn:** Mình đã dựa vào "cơ chế khóa" để biện minh cho nhãn F5. Lập luận đó yếu, vì chính cơ chế khóa bị lỗi. Mình sẽ sửa lý do của F5 trong bảng cho đúng.

Và đây đúng là một **Failure Mode đắt giá**: Trên cùng cụm dòng 46–64, Semgrep chỉ nêu lỗi nhỏ (timing), còn **2 lỗi thật nặng hơn (mật khẩu rõ, race phá cơ chế khóa) thì không rule nào nêu tên**.

Mình sửa bảng nhãn như sau: giữ nhãn F5 là "mơ hồ", đổi lý do, và thêm ghi chú về 2 lỗi thật liền kề.

**Claude:**

Giờ thêm ghi chú về 2 lỗi thật liền kề mà Ngọc tìm ra, đặt ngay sau bảng.

**Claude:**

Mình kiểm tra xem bảng lỗ hổng nhóm đã có "mật khẩu lưu rõ" chưa, để ghi cho đúng chứ không đoán.

**Claude:**

Bảng lỗ hổng nhóm **đã có** mật khẩu rõ (STT 21) và một mục về khóa tài khoản (STT 48). Mình xem kỹ STT 48 để biết nó có bao gồm race chưa, rồi sửa ghi chú cho đúng.

**Claude:**

Đã rõ:
- **Mật khẩu rõ: đã có ở STT 21** (A04, CWE-256, trích đúng `server.js:23,46`). Mình ghi "STT A07 phần khác" là sai, phải sửa.
- **STT 48 chỉ nói logic khóa sai** (tăng +2, ngưỡng ≥3, 180s so với FR-02 "3 lần/30s). Nó **không** nói về race/đồng thời. Nên lost-update là lỗi **mới, chưa có trong bảng**.

Mình sửa lại ghi chú cho đúng.

**Claude:**

Xong phần kiểm chứng. Mình cập nhật checklist rồi tóm tắt.

**Claude:**

Ngọc soi đúng chỗ. Cả hai quan sát đều đúng, và quan trọng là chúng **làm lộ một điểm sai trong lập luận cũ của mình**.

**Kết quả kiểm chứng:**

| Điều Ngọc nêu | Kiểm chứng | Kết luận |
| --- | --- | --- |
| Mật khẩu lưu rõ, so trực tiếp | Không có hàm băm nào trong `server.js`, `database.js`, `package.json`. Cột `password TEXT` | Đúng. **Đã có trong bảng nhóm, STT 21** (A04, CWE-256) |
| Cơ chế khóa không an toàn với request đồng thời | `db.get` đọc rồi `db.run` ghi, không nguyên tử. Nhiều request sai cùng lúc đọc `login_attempts=0`, cùng ghi 2, bộ đếm kẹt ở 2, **khóa không kích hoạt** | Đúng. **Lỗi mới, chưa có trong bảng** (CWE-362). STT 48 chỉ nói logic khóa sai, không nói race |

**Điểm mình phải sửa:** Trong bảng nhãn, mình từng lấy lý do "tài khoản bị khóa sau vài lần sai" để biện minh F5 là không đáng kể. Lý do đó **yếu**, vì chính cơ chế khóa bị race. Mình đã sửa lý do F5 sang rào cản thật: **tín hiệu timing của `===` cỡ dưới micro-giây, dưới ngưỡng đo qua mạng (nhiễu mili-giây)**, rào cản này độc lập với khóa. Nên nhãn F5 **vẫn là "mơ hồ"**, nhưng giờ lý do đứng vững. Mình ghi rõ trong file là **chưa đo thực nghiệm** timing, không khẳng định quá điều mình kiểm được.

**Thu hoạch lớn nhất:** Đây là một Failure Mode đắt. Trên cùng cụm dòng 46–64, Semgrep chỉ nêu lỗi nhỏ (timing), còn 2 lỗi nặng hơn (mật khẩu rõ, race phá khóa) thì không rule nào nêu tên. Mình đã thêm mục **§2.1** vào [reference_labels.md](scripts/ai_triage/reference_labels.md) ghi lại 2 lỗi này kèm bằng chứng, để dùng cho mục Failure Modes và đề xuất thêm 1 dòng CWE-362 vào bảng lỗ hổng nhóm.

**Còn lại cần Ngọc:**
1. Duyệt tiếp bảng nhãn từ F5 trở đi (đã duyệt F1, F2, F4, F6).
2. Lỗi race là của handler login, thuộc mảng A01 của Hương (kiểm soát truy cập/xác thực) hay mảng A06/A09 của Ngọc? Ngọc cho mình biết để ghi đúng người khi thêm vào bảng lỗ hổng nhóm, hoặc Ngọc chuyển cho Hương.

Về commit: `reference_labels.md` là file mới trên `ngoc/ai`. Mình gộp cùng các kết quả AI khi Ngọc duyệt xong bảng, rồi mới mở PR một lần cho cả nhánh. Chưa commit riêng lúc này.

### Prompt 2.32 (10:47 23/10/2026)

```text
Tín hiệu thời gian của === dưới micro-giây -> Bạn đã kiểm chứng chưa?
```

**Claude:**

Chưa. Mình viết câu đó như một sự thật đã biết, nhưng thực tế mình **chưa đo**, chỉ suy từ kiến thức chung. Đó đúng là lỗi "khẳng định khi chưa kiểm chứng". Mình đo thật bây giờ bằng Node, rồi thay con số suy đoán bằng số đo được.

**Claude:**

Kết quả này **ngược với lý thuyết** (lẽ ra khớp 20 ký tự phải lâu hơn khác ngay ký tự đầu), nên benchmark của mình đang đo nhiễu chứ không phải tín hiệu sạch, nhiều khả năng do chuỗi tạo bằng nối/cắt (cons/sliced string) phải "làm phẳng" khi so. Mình đo lại với chuỗi phẳng và loại các lỗi dựng dữ liệu.

**Claude:**

Giờ kết quả **khớp lý thuyết**: khác ở ký tự đầu nhanh hơn, khớp 20 ký tự chậm hơn, delta dương. Đây mới là số đo đáng tin. Mình lưu benchmark sạch làm minh chứng và sửa lại câu trong bảng bằng số đo thật.

**Claude:**

Ngọc bắt đúng. Mình đã viết "dưới micro-giây" như sự thật trong khi chưa đo. Giờ mình đã **đo thật** bằng Node.

**Kết quả** ([scripts/ai_triage/timing_signal_bench.js](scripts/ai_triage/timing_signal_bench.js), Node v20.19.5):

| Kịch bản | Thời gian mỗi phép `===` |
| --- | --- |
| Khác ngay ký tự đầu | ~3,52 ns |
| Khớp 20 ký tự rồi mới khác | ~4,12 ns |
| **Chênh lệch (tín hiệu khai thác)** | **~0,6 ns / 20 ký tự** |

**Quá trình, kể cả chỗ sai:** Lần đo đầu cho kết quả **ngược lý thuyết** (khác ký tự đầu lại chậm hơn). Đó là dấu hiệu benchmark đang đo nhiễu, không phải tín hiệu. Nguyên nhân: Mình dựng chuỗi bằng nối/cắt, tạo ra cons/sliced-string phải "làm phẳng" khi so, overhead đó át mất tín hiệu. Đo lại bằng chuỗi phẳng (`String.fromCharCode`) mới ra kết quả sạch và khớp lý thuyết. Mình ghi cả bài học này trong đầu file benchmark.

**Giờ con số là đo được, không phải suy đoán:**
- Cả phép `===` khoảng **4 ns** (đúng là dưới micro-giây, nhưng giờ có số cụ thể).
- Tín hiệu khai thác chỉ **~0,6 ns** trên 20 ký tự. Nhiễu mạng cỡ mili-giây (~1.000.000 ns), tức tỉ lệ nhiễu trên tín hiệu khoảng 1,6 triệu lần.

**Ranh giới mình nói rõ trong file:** Đây là đo **local trong tiến trình**, chứng minh tín hiệu nhỏ cỡ nào. Mình **không** đo khai thác qua mạng thật, nên phần "không khai thác được từ xa" vẫn là suy luận từ tỉ lệ tín hiệu-nhiễu, được ghi là "chưa đo thực nghiệm qua mạng". Nhãn F5 vẫn là "mơ hồ", nhưng giờ dựa trên số đo thật.

Mình đã sửa câu trong [reference_labels.md](scripts/ai_triage/reference_labels.md) F5 cho khớp số đo, và thêm benchmark vào `scripts/ai_triage/` làm minh chứng tái lập được.

### Prompt 2.33 (10:54 23/10/2026)

```text
Tôi nghĩ ở F13 nên ghi kiểu rủi ro nghe lén từ xa thấp trong ngữ cảnh kiểm thử cục bộ. Chưa kiểm chứng môi trường thực thi khác vậy vậy á thay vì khẳng định chắc HTTP tới localhost luôn an toàn.
```

**Claude:**

Mình kiểm tra thêm một điều trước khi sửa: `test_profile.js` có được gọi từ đâu trong ứng dụng không, để câu "script thử cục bộ" có căn cứ.

**Claude:**

`test_profile.js` không được file nào gọi tới và không nằm trong `npm scripts`, tức là script chạy riêng bằng tay. Mình sửa F13 theo cách diễn đạt của Ngọc.

**Claude:**

Mình đã sửa F13 ở cả 2 chỗ trong [reference_labels.md](scripts/ai_triage/reference_labels.md): bảng nhãn và bảng "Khác với bản triage trước".

**Nội dung mới:**
- **Lý do:** Rủi ro bị nghe lén từ xa **thấp trong ngữ cảnh kiểm thử cục bộ** (URL cố định `localhost`). **Chưa kiểm chứng các môi trường thực thi khác**, ví dụ script bị sửa để gọi máy chủ từ xa, hoặc chạy trong container/mạng dùng chung. Vì vậy không khẳng định HTTP tới localhost luôn an toàn.
- **Bằng chứng thêm (mình vừa kiểm):** `test_profile.js` không được file nào khác gọi tới và không nằm trong `npm scripts`. Như vậy "script chạy riêng bằng tay" giờ có căn cứ, không chỉ suy từ tên file.

Nhãn F13 vẫn là "mơ hồ theo định nghĩa".

Chỗ này cũng cho thêm một ý cho Failure Modes: Cả Claude (Prompt A) lẫn skill brocards đều viết kiểu khẳng định tuyệt đối, như *"Plain HTTP to localhost does not cross a network an attacker can sniff"*. Đó là lỗi **AI nói chắc quá mức bằng chứng**, đúng loại mà Ngọc vừa sửa cho bảng nhãn. Lúc chấm 6 cách triage, mình sẽ ghi nhận điểm này.

### Prompt 2.34 (10:55 23/10/2026)

```text
Tôi đã chấm xong hết 13 cái rồi đó. Đến lượt bạn.
```

**Claude:**

Mình đọc lại bảng nhãn để chắc Ngọc đã duyệt cả 13 dòng và xem có nhãn nào Ngọc đổi không.

**Claude:**

Giờ mình dựng ma trận nhãn của 6 cách bằng script, đọc thẳng từ các file output, để không chép tay sai.

**Claude:**

Đã thấy câu gốc ở trang 11 của PDF: *"Our goal was neither to evaluate nor choose the "best" tools."* Mình viết file chấm điểm.

**Claude:**

Giờ cập nhật mục 6–8 của prompt template theo kết quả chấm chính thức.

**Claude:**

Các phần mình tự viết đều không có dấu cấm. Riêng output của ChatGPT có vài dấu "—", đó là nguyên văn của AI nên giữ nguyên. Mình cập nhật checklist.

**Claude:**

Mình đã chấm xong 6 cách triage theo nhãn tham chiếu Ngọc duyệt. Chỉ tính 11 finding, bỏ F5 và F13 vì là mơ hồ theo định nghĩa.

**Kết quả** ([scripts/ai_triage/comparison_6_runs.md](scripts/ai_triage/comparison_6_runs.md)):

| | Claude A | Claude + brocards | ChatGPT 6 Plus | ChatGPT Free | Gemini 3.1 Pro | Gemini 4 Argon |
| --- | --- | --- | --- | --- | --- | --- |
| Đồng thuận (11) | 11/11 | 10/11 | 10/11 | 10/11 | 10/11 | 10/11 |
| Kết luận ngược (real ↔ FP) | 0 | 0 | 0 | 0 | 0 | 0 |
| F13: Cách nói | Tuyệt đối | Tuyệt đối | Đúng mức | Đúng mức | Tuyệt đối | Tuyệt đối |
| Ghép OWASP ↔ CWE sai | 3 | Không xuất mã | 1 | 9 | 9 | 1 |
| Bịa số dòng / file / CVE | 0 | 0 | 0 | 0 | 0 | 0 |

**Những gì rút ra:**
1. **Không AI nào kết luận ngược.** Mọi chỗ lệch đều là "cần thêm thông tin" vì input chỉ có đoạn code ngắn: F3 thiếu code frontend, F7 thiếu đoạn trả token trong response.
2. **Khác biệt thật nằm ở cách nói.** Với F13, chỉ 2 bản ChatGPT giới hạn kết luận trong ngữ cảnh cục bộ, đúng như cách Ngọc sửa nhãn. 4 cách còn lại, kể cả Claude, khẳng định tuyệt đối là an toàn.
3. **Ghép mã OWASP/CWE là chỗ AI sai nhiều nhất, kể cả Claude.** Mình đã đối chiếu danh sách CWE chính thức trên top10.owasp.org. Ví dụ CWE-798 thuộc A07, nhưng nhiều AI xếp vào A02 hoặc A04.
4. **ChatGPT Free không thua bản Plus về nhãn** (cùng 10/11), nhưng ghép mã sai 9 dòng so với 1. Mẫu chỉ 11 finding nên đây là quan sát, chưa phải kết luận.
5. **Không AI nào thấy race `login_attempts`.** Lỗi này do Ngọc phát hiện khi đọc toàn bộ handler.

Trong file, mình ghi rõ đây **không phải bảng xếp hạng model**, có trích câu gốc của NIST (tr. 11) để làm căn cứ.

**Các file đã cập nhật:**
- 4 output ChatGPT/Gemini đã chuyển vào `scripts/ai_triage/`, đầu mỗi file có model, gói và link chia sẻ.
- [scripts/ai_prompt_template.md](scripts/ai_prompt_template.md) lên **Draft 0.3**: nhật ký đủ 6 lần chạy, bảng so sánh tóm tắt, rủi ro đã quan sát được.
- Bảng so sánh cũ trong file kết quả Claude và brocards có thêm ghi chú "đã thay thế", trỏ sang file chấm chính thức.

**Lệnh commit** (Ngọc đang ở `ngoc/ai`):
```
git add scripts/ai_triage/reference_labels.md scripts/ai_triage/timing_signal_bench.js
git commit -m "[ai] add NIST-based reference labels and timing signal benchmark"

git add scripts/ai_triage/promptA_chatgpt-6_plus_output.md scripts/ai_triage/promptA_chatgpt-free_reasoning_output.md scripts/ai_triage/promptA_gemini-3.1-pro_plus_output.md scripts/ai_triage/promptA_gemini-4-argon_pro_output.md
git commit -m "[ai] add ChatGPT and Gemini Prompt A runs"

git add scripts/ai_triage/comparison_6_runs.md scripts/ai_triage/promptA_claude_output.md scripts/ai_triage/brocards_claude_output.md
git commit -m "[ai] score six triage runs against reference labels"

git add scripts/ai_prompt_template.md
git commit -m "[ai] update prompt template with six-run results"

git push
git checkout main
```

**Khối B đã xong việc**, nên đến lúc mở **PR `ngoc/ai` → `main`**. Nội dung mô tả PR gợi ý:
> AI triage for T09: Prompt template (Draft 0.3), Semgrep input builder, reference labels (NIST SP 500-297, reviewed 13/13), six triage runs (Claude, Claude + Trail of Bits brocards skill, ChatGPT Plus/Free, Gemini Plus/Pro) with scoring in `scripts/ai_triage/comparison_6_runs.md`.

**Về lịch:** Bây giờ là **11:00**, khối B trễ 1 tiếng. Phần lớn thời gian đó đổ vào việc dựng nhãn tham chiếu, mà bảng này lại chính là **đáp án của Activity (khối C)**, nên khối C đã có nền. Mình đề xuất làm Activity Worksheet từ giờ tới **12:30** (gộp bớt nghỉ trưa, còn 30'), các khối sau giữ nguyên giờ. Ngọc đồng ý thì mình bắt đầu ngay.

### Prompt 2.35 (11:02 23/10/2026)

```text
Tôi đã commit, đang mở PR. Cập nhật checklist và bắt đầu đi.
```

**Claude:**

Bốn commit đã lên GitHub, và `ngoc/report` cập nhật kiểu fast-forward được từ `main`. Mình chỉnh lịch trong checklist rồi bắt đầu khối C.

**Claude:**

Mười hai thẻ đã đúng dữ liệu thật. Giờ mình viết file worksheet cho nhóm bạn (không có đáp án).

**Claude:**

Mình đã soạn xong Activity, gồm 2 file, sớm hơn mốc 12:30 dự kiến.

**[activity/Activity_Worksheet.md](activity/Activity_Worksheet.md)** (phát cho nhóm bạn, viết tiếng Anh):
- Phần chuẩn bị và giải thích 3 nhãn bằng lời đơn giản, kèm 2 lưu ý: "một thẻ có thể chấp nhận nhiều nhãn nếu lý do đúng" và "nhiều thẻ có thể cùng một lỗi gốc".
- Timeline 25 phút theo đúng 5 bước của đề T09.
- **12 thẻ (C01–C12)**, đã xáo thứ tự. Mỗi thẻ có rule, mức độ, vị trí, thông báo nguyên văn của Semgrep và **2 dòng code thật**. Thẻ được sinh bằng script từ JSON nên không có lỗi chép tay. Thẻ đặt trong khối `text`, nên các dấu `==` không bị trình xem Markdown tô vàng như lúc trước.
- Phiếu trả lời, rubric tự chấm (tối đa 13 điểm, có điểm thưởng nếu phát hiện nhóm thẻ trùng gốc), ô viết heuristic và phiếu 1 phút.

**[activity/Activity_Answer_Key.md](activity/Activity_Answer_Key.md)** (chỉ người điều phối giữ, **tách riêng** để không lộ khi gửi worksheet trước 3 ngày):
- Bảng tóm tắt: nhãn được chấp nhận, nhãn cuối, lý do một dòng.
- Từng thẻ có **lệnh reproducer bằng `grep`/`sed`**. Mình đã chạy thử hết. Nhóm bạn chỉ cần clone repo EShop, không cần chạy ứng dụng.
- Bảng nhãn của 6 lượt AI cho bước thảo luận 0:18–0:23, các heuristic mẫu và ghi chú cho người điều phối.

**Thiết kế đáng chú ý:**
- **Thẻ chỉ có 2 dòng code**, nên vài thẻ chấp nhận "need more info" dù nhãn cuối là real hoặc FP. Ví dụ C06: 2 dòng hiển thị không chứa khóa bí mật, vì rule báo lệch vị trí. Cách này đúng tinh thần NIST ("unable to determine correctness").
- **6/12 thẻ là cùng một lỗi** (khóa JWT ghi cứng). Đây là bài học "đếm finding khác đếm lỗ hổng".

Mình đã rà và sửa 3 câu trong file đáp án trước khi báo Ngọc: "AI mất 1–2 phút" (thực tế chỉ 2 lượt Claude có đo giờ), số dòng ghi `db.run`, và mức ngữ cảnh mà AI được thấy.

**Ngọc cần review** 2 file, nhất là cột "Accepted labels" trong bảng tóm tắt của file đáp án. Đây là chỗ có lựa chọn chủ quan nhất.

**Lệnh commit** (Activity thuộc nhánh `ngoc/report`, nhánh này còn làm tiếp User_Guide và slide nên **chưa mở PR**):
```
git checkout ngoc/report
git merge --ff-only main
git add activity/Activity_Worksheet.md activity/README.md
git commit -m "[activity] add False-Positive Triage Sprint worksheet with 12 Semgrep cards"
git add activity/Activity_Answer_Key.md
git commit -m "[activity] add answer key with reproducers and AI comparison"
git push
```
Đổi nhánh không làm mất file, vì các file trong `activity/` mới tạo đều chưa được git theo dõi (còn README thì giống hệt giữa 2 nhánh).

**Phần "Nếu kịp" của khối C** là làm thử và bấm giờ. Ngọc đã biết đáp án nên tự làm sẽ không đo đúng. Nếu An hoặc Hương rảnh 10 phút làm thử phần phân loại thì số đo sẽ thật hơn. Còn không thì để việc này vào phần 10% cải thiện.

Sau khi commit, mình sang **khối D (A06/A09/SSRF)**. Khối D bắt đầu sớm hơn lịch được hơn 1 tiếng.

### Prompt 2.36 (11:11 23/10/2026)

```text
Activity này là hoạot động trên lớp hả? Nhưng mà nhóm chỉ được trình bày 20 phút (không kể kiến thức chung với nhóm còn lại) nên là phải cân bằng activity và thuyết trình.
```

**Claude:**

Mình kiểm tra tài liệu môn xem có quy định thời lượng cụ thể nào không, trước khi đề xuất cách cân bằng.

**Claude:**

Đúng vậy, đây là hoạt động trên lớp (Stage S6–S7): Khán giả làm worksheet ngay trong buổi seminar. Tài liệu môn đang tính theo **cả buổi 45 phút cho một chủ đề** (`Seminar_Workflow_Briefing.pdf` và Seminar_Guide):

| Phần | Thời lượng theo tài liệu môn |
| --- | --- |
| Pitch | 10 phút |
| Live demo | 10 phút |
| Audience activity | 20 phút |
| Q&A | 5 phút |

Briefing còn liệt kê lỗi thường gặp: *"Activity worksheet that cannot finish in 25 min"*. Tức 25 phút là **mức trần**, làm ngắn hơn vẫn đạt.

Nhưng T09 có 2 nhóm chung một chủ đề. Nếu mỗi nhóm chỉ có 20 phút thì bản 12 thẻ / 25 phút mình vừa soạn **không vừa**. Mình đề xuất làm **2 tầng**, giữ nguyên nội dung đã có:

| | Bản trên lớp (rút gọn) | Bản đầy đủ (đã soạn) |
| --- | --- | --- |
| Dùng khi | Trong 20 phút của nhóm | Gửi trước 3 ngày để tự luyện, và là bản nộp |
| Số thẻ | 6 thẻ | 12 thẻ |
| Thời gian | ~8 phút: 3' phân loại, 3' công bố đáp án, 2' AI + heuristic | ≤ 25 phút, đúng yêu cầu đề |
| Đủ bài học? | Đủ 3 nhãn, 1 thẻ mơ hồ, 1 cặp trùng gốc, 1 thẻ "rule báo nhẹ hơn thực tế" | Đủ hết |

Với 20 phút, mình gợi ý chia: **~10' trình bày + demo, ~8' activity, ~2' Q&A**. Rubric chấm activity 20% và đề nói *"the activity is the centrepiece"*, nên không nên cắt activity xuống dưới khoảng 8 phút.

Trước khi sửa file, mình cần Ngọc xác nhận 2 điều mà tài liệu không ghi (mình không đoán được):
1. **20 phút đó đã bao gồm activity và Q&A chưa?** Hay activity của cả chủ đề T09 nằm ở một khung giờ riêng?
2. **Activity do mỗi nhóm tự làm, hay 2 nhóm T09 làm chung một activity?** Nếu làm chung thì phải phối hợp với nhóm kia để chia thẻ: phần lỗ hổng của mình (Nhóm A) và phần của họ (Nhóm B).

Nếu chưa hỏi được nhóm kia hay thầy thì mình cứ làm theo phương án 2 tầng ở trên. Bản đầy đủ vẫn dùng được trong mọi trường hợp, chỉ cần thêm một mục "In-class short version (8 min)" chọn ra 6 thẻ.

### Prompt 2.37 (11:14 23/10/2026)

```text
1. 20 phút là bao gồm tất cả rồi.
2. activity do mỗi nhóm tự làm. Activity 8 phút có vẻ cũng khá nhiều đó. Bạn cũng nên cân tải tính cho đúng vì có AI làm nữa. Như bạn thấy nãy tôi và bạn làm phần AI output không có nhiêu hết, rất nhanh, chủ yếu là phần phân nhãn xem thử AI liệu có kết luận đúng không. Nhãn vẫn phân đúng, chỉ là diễn đạt có vẻ chưa đúng (?)
```

**Claude:**

Ngọc nhận xét đúng, và kết quả chấm ở trên củng cố điều đó.

**Câu "nhãn vẫn đúng, chỉ diễn đạt chưa đúng" có chính xác không?** Đúng, và có số liệu:
- **Nhãn:** Trên 11 finding có đáp án rõ, **0 kết luận ngược** ở cả 6 lượt AI. Chỗ lệch duy nhất là "need more info" do thiếu code.
- **Diễn đạt:** Ở F13, 4/6 lượt khẳng định tuyệt đối "an toàn". Ở F5, 2 lượt Gemini gắn độ tin High cho timing attack, trong khi tín hiệu đo được chỉ ~0,6 ns.
- **Mã OWASP/CWE:** Cả 5/5 lượt có xuất mã đều ghép sai ít nhất 1 dòng (1 đến 9 dòng).

Vậy với AI, **việc của con người không còn là gắn nhãn, mà là kiểm tra lại AI**. Phần này đúng với mục tiêu của đề T09: *"Use AI tools to draft... — audit both"*. Activity nên bám vào đó, vừa ngắn hơn vừa đúng trọng tâm.

**Đề xuất: Bản trên lớp ~5 phút, "AI Triage Audit"**
| Thời gian | Việc | Nội dung |
| --- | --- | --- |
| 0:00–0:30 | Giới thiệu | Chiếu 3 nhãn và 3 câu hỏi kiểm tra AI lên slide |
| 0:30–2:00 | **Tự gắn nhãn 2 thẻ** | C01 (`token == null`, FP) và C07 (mã reset, real và nặng hơn rule nói). Chọn 2 thẻ này vì nhanh và có bài học rõ |
| 2:00–3:30 | **Kiểm tra 2 câu trả lời thật của AI** | Mỗi câu hỏi 3 ý: (1) Nhãn đúng không? (2) Câu chữ có nói quá bằng chứng không? (3) Mã OWASP/CWE có khớp không? |
| 3:30–5:00 | Công bố đáp án + heuristic | Mỗi nhóm nói 1 heuristic |

Hai câu trả lời AI dùng cho bước kiểm tra, lấy nguyên văn từ các lượt chạy thật:
- **Gemini 3.1 Pro về F13:** *"unencrypted HTTP is standard and safe"* (High), mã *"Insecure Design / CWE-319"*. Đáp án: Nhãn chấp nhận được, nhưng **nói quá** và **sai mã** (CWE-319 thuộc A04).
- **ChatGPT Free về F4:** Nhãn REAL, mã *"A02 Security Misconfiguration; CWE-798"*. Đáp án: Nhãn đúng, nhưng **sai mã** (CWE-798 thuộc A07).

Với cách này, khán giả thấy ngay điều nhóm mình phát hiện: AI phân loại nhanh và đúng, nhưng con người vẫn phải kiểm câu chữ và mã tham chiếu.

**Bản 12 thẻ vẫn giữ** làm bản tự luyện, gửi trước 3 ngày. Bản này đáp ứng yêu cầu "≤ 25 phút, nhóm bạn tự làm được" của đề, và người đọc trước sẽ hiểu bối cảnh nhanh hơn trong 5 phút trên lớp.

**Phân bổ 20 phút gợi ý (để chốt khi làm slide)**
| Phần | Thời lượng |
| --- | --- |
| Trình bày (SAST/DAST, lỗ hổng Nhóm A, failure modes) | ~8' |
| Demo (1 tính năng truyền thống + 1 tính năng AI, theo luật pairing) | ~5' |
| Activity | ~5' |
| Q&A | ~2' |

Ngọc đồng ý thiết kế 5 phút này thì mình thêm mục **"In-class version (5 min)"** vào đầu worksheet, và phần đáp án tương ứng vào file đáp án. Nếu Ngọc muốn đổi thẻ hay đổi 2 câu trả lời AI thì cứ nói.

### Prompt 2.38 (11:17 23/10/2026)

```text
Tôi đồng ý giữ bản 12 thẻ làm bản tự luyện. Còn bản trên lớp, chúng ta có thể lọc ra những nhãn cần thiết để thực hành (dễ sai, cần check kỹ, dễ gây ảo giác cho AI,... nếu có), và sắp xếp thứ tự ưu tiên từ cao xuống thấp, tối thiểu làm được ít nhất 2 nhãn, để các nhóm nhanh hơn có thể làm được nhiều nhãn hơn, chúng ta chỉ giới hạn thời gian. Hoặc chúng ta để cả 12 thẻ nhưng sắp xếp thứ tự ưu tiên.
```

**Claude:**

Mình chọn phương án **"giữ cả 12 thẻ, thêm thứ tự ưu tiên"**: Một bộ thẻ dùng cho cả hai bản, không phải duy trì 2 bộ. Bản tự luyện giữ thứ tự xáo C01–C12, còn bản trên lớp đi theo danh sách ưu tiên.

Thứ tự ưu tiên dựa trên **bằng chứng thật** từ kết quả chấm: người dễ sai ở đâu, AI bất đồng hoặc nói quá ở đâu, và thẻ có bài học riêng không trùng.

| Ưu tiên | Thẻ | Vì sao đứng ở đây |
| --- | --- | --- |
| P1 | C03 (CSRF) | Bẫy "thiếu bảo vệ nghe nguy hiểm"; **4/6 lượt AI không kết luận được** |
| P2 | C07 (mã reset) | Rule báo nhẹ hơn thực tế; **skill brocards trả "cần thêm thông tin"** |
| P3 | C05 (so mật khẩu) | Mơ hồ; **3 nhãn AI khác nhau, Gemini nói chắc quá mức**; giấu 2 lỗi nặng hơn |
| P4 | C08 (localhost) | Mơ hồ; **4/6 lượt AI khẳng định tuyệt đối "an toàn"** |
| P5 | C06 | Rule báo lệch vị trí |
| P6 | C04 | Bẫy "chỉ là file test" |
| P7 | C01 | FP rõ, bài học "rule khớp mẫu, không khớp nghĩa" |
| P8–P9 | C02, C11 | Real dễ, mọi AI đều đúng |
| P10–P12 | C09, C12, C10 | Trùng gốc với C11/C04 |

Tối thiểu mỗi nhóm làm **P1, P2** (một thẻ FP, một thẻ real), đủ để thấy cả 2 kiểu bẫy. Mình đặt mặc định **5 phút: 3' làm từ trên xuống, 2' công bố đáp án P1–P4**. Không làm hết thì không bị trừ điểm.

Lý do của từng mức ưu tiên chỉ ghi trong file đáp án, vì ghi vào worksheet là lộ gợi ý.

**Claude:**

Mình ghi ràng buộc thời lượng vào memory, vì nó sẽ quyết định cách làm slide và demo.

**Claude:**

Mình đã thêm bản trên lớp vào cả 2 file. Bộ 12 thẻ giữ nguyên.

**[Activity_Worksheet.md](activity/Activity_Worksheet.md):**
- Thêm **mục 0 "In-class version (5 minutes)"** ở đầu: làm từ trên xuống theo danh sách ưu tiên, tối thiểu P1 và P2, nhóm nhanh làm tiếp, hết giờ thì dừng và thẻ chưa làm không bị trừ điểm.
- Danh sách ưu tiên **chỉ có thứ tự**, không ghi lý do để khỏi lộ gợi ý.
- Phần 25 phút đổi tên thành bản tự luyện. Rubric chuyển sang "điểm trên số thẻ đã làm".

**[Activity_Answer_Key.md](activity/Activity_Answer_Key.md):**
- Thêm **mục 0**: lý do xếp ưu tiên từng thẻ, kèm bằng chứng từ 6 lượt AI.
- Thêm **kịch bản công bố P1–P4** cho 2 phút cuối: mỗi thẻ có câu cần nói, AI đã nói gì và heuristic rút ra. Nếu các nhóm chỉ kịp P1–P2 thì chỉ công bố 2 thẻ đó.

Khi soát lại, mình sửa thêm một câu ở P3: "cơ chế khóa bị vượt qua" giờ ghi rõ là **suy ra từ code, chưa chạy thử**.

Memory đã ghi ràng buộc **20 phút tổng (gồm activity và Q&A)**, để lúc làm slide và demo mình chia thời lượng theo đúng ràng buộc này.

**Lệnh commit** (lên `ngoc/report`, chưa mở PR):
```
git checkout ngoc/report
git merge --ff-only main
git add activity/Activity_Worksheet.md activity/README.md
git commit -m "[activity] add False-Positive Triage Sprint worksheet with in-class priority order"
git add activity/Activity_Answer_Key.md
git commit -m "[activity] add answer key with reveal script, reproducers and AI comparison"
git push
```

Bây giờ là **11:19**. Khối C xong sớm hơn mốc 12:30, nên mình sang **khối D (A06 / A09 / SSRF theo khung 7 bước)** khi Ngọc commit xong.

### Prompt 2.39 (11:26 23/10/2026)

```text
Phiếu này bắt buộc ghi tiếng Anh sao?
```

**Claude:**

Không bắt buộc. Mình đã đối chiếu lại Seminar_Guide: Môn chỉ ghi rõ tiếng Anh cho 3 thứ là **User_Guide.md** (*"≥ 6 sections, English"*), **thuyết minh video** (*"English narration"*) và **Final_Reflection.md** (*"300 words English"*). Dòng `Activity_Worksheet.md` không ghi ngôn ngữ, đề T09 cũng vậy.

Mình đã tự chọn tiếng Anh mà không hỏi Ngọc trước. Lẽ ra phải hỏi.

**Cân nhắc:**
- **Người dùng phiếu là các bạn trong lớp**, và bản trên lớp chỉ có 5 phút. Hướng dẫn tiếng Việt đọc nhanh hơn, nên nhiều thời gian hơn dành cho việc phân loại.
- **Nội dung thẻ** (rule, thông báo Semgrep, code) phải **giữ nguyên tiếng Anh**, vì đó là output thật của công cụ.
- **Tên 3 nhãn** (REAL / FALSE POSITIVE / NEED MORE INFO) nên giữ tiếng Anh, để khớp với đề T09 và với output của Semgrep và AI.

**Mình đề xuất:** Viết phiếu bằng **tiếng Việt**, giữ nguyên tiếng Anh cho nội dung thẻ, tên nhãn và thuật ngữ (SAST, finding, false positive). File đáp án cũng chuyển sang tiếng Việt cho đồng bộ. Chỉ giữ một bản để không phải sửa song song hai bản.

Ngọc chọn hướng nào:
- **(a)** Tiếng Việt như đề xuất trên.
- **(b)** Song ngữ (hướng dẫn có cả tiếng Việt và tiếng Anh).
- **(c)** Giữ tiếng Anh.

Nếu chọn (a), mình chuyển ngay. Ngọc chưa commit 2 file nên chưa có gì phải sửa lại trên git.

### Prompt 2.40 (11:26 23/10/2026)

```text
a
```

**Claude:**

Mình chuyển cả 2 file sang tiếng Việt. Nội dung 12 thẻ, tên nhãn, câu trích nguyên văn của AI và lệnh reproducer giữ nguyên tiếng Anh. Trước hết là worksheet:

**Claude:**

File đáp án vừa bị sửa trên đĩa sau lần mình đọc cuối. Có thể Ngọc đã chỉnh gì đó. Mình đọc lại để không ghi đè mất thay đổi của Ngọc.

**Claude:**

Mình đã chuyển cả 2 file sang tiếng Việt.

- **[Activity_Worksheet.md](activity/Activity_Worksheet.md):** Toàn bộ hướng dẫn, bảng 3 nhãn, lịch trình, phiếu trả lời, rubric và phiếu 1 phút đã bằng tiếng Việt.
  - Giữ tiếng Anh: 12 thẻ (output Semgrep và code nguyên văn), tên nhãn REAL / FP / NMI, và các thuật ngữ như SAST, finding, false positive.
  - Đầu mục 4 có một dòng giải thích vì sao thẻ giữ tiếng Anh.
- **[Activity_Answer_Key.md](activity/Activity_Answer_Key.md):** Đã dịch hết. Các câu trích nguyên văn của AI và lệnh reproducer giữ tiếng Anh. Những câu đã sửa trước đó (race "suy ra từ code, chưa chạy thử", chỉ 2 lượt Claude có bấm giờ, 5/5 lượt xuất mã OWASP sai ít nhất 1 dòng) vẫn giữ đúng.

**Một chỗ mình sửa thêm khi dịch:** Ở bản tự luyện 25 phút, bước "Công bố" cần file đáp án, nhưng file này chỉ người điều phối giữ. Mình ghi rõ: *"người điều phối giữ; Group05 chia sẻ sau buổi seminar"*, để người tự luyện ở nhà biết lúc nào có đáp án.

Memory đã ghi quyết định ngôn ngữ của Activity.

**Lệnh commit** (giống lần trước, giờ là bản tiếng Việt; lên `ngoc/report`, chưa mở PR):
```
git checkout ngoc/report
git merge --ff-only main
git add activity/Activity_Worksheet.md activity/README.md
git commit -m "[activity] add False-Positive Triage Sprint worksheet with in-class priority order"
git add activity/Activity_Answer_Key.md
git commit -m "[activity] add answer key with reveal script, reproducers and AI comparison"
git push
```

Bây giờ là **11:30**. Commit xong, mình sang **khối D (A06 / A09 / SSRF)**.

### Prompt 2.41 (12:50 23/10/2026)

```text
Trước khi qua khối D, tôi cần hỏi 1 câu: Đã tạo PR cho report chưa hay làm tiếp mới tạo PR?
Tiện thể tôi đã commit, nhớ cập nhật tiến độ ở checklist.
```

**Claude:**

**Chưa tạo PR cho `ngoc/report`, và đúng là chưa nên tạo.** Theo nguyên tắc Ngọc đặt (mỗi nhánh một PR, mở khi nhánh xong hẳn), `ngoc/report` còn phải nhận thêm:
- Các mục của Ngọc trong User_Guide (khối E, 15:00–17:30).
- Slide EN + VI và bản pptx/pdf (khối F).
- Phần ghép User_Guide từ An và Hương (khối 20:15).

Nên PR `ngoc/report` → `main` mở **chậm nhất 20:15**, như trong checklist, để An/Hương có thời gian duyệt trước 22h.

**Đã kiểm trạng thái git** (lúc 11:35):
- `ngoc/report` có 2 commit Activity (`ff197e4`, `b46cc59`), đã push đủ, không còn gì chưa commit.
- **PR `ngoc/ai` chưa được merge vào `main`.** Mình không có công cụ `gh` nên không xem được trạng thái PR trên GitHub, chỉ biết `main` chưa chứa các commit đó. Nếu An/Hương chưa duyệt, Ngọc nhắc giúp, vì file đáp án Activity trỏ tới `scripts/ai_triage/...` và cần PR này vào `main` trước khi đóng gói.

**Checklist đã cập nhật:** Activity (2 file) đánh dấu xong kèm hash commit, khối C ghi "chưa mở PR, còn User_Guide + slide", PR `ngoc/ai` ghi "chưa merge". Trong bảng file nộp, Activity chuyển sang ✅.

Khối D làm trên nhánh **`ngoc/design`**, theo CONTRIBUTING (A06 Insecure Design). Nhánh này chưa tồn tại, nên trước khi mình bắt đầu ghi file, Ngọc tạo nhánh từ `main`:
```
git checkout main
git pull
git checkout -b ngoc/design
```
Trong lúc đó, mình bắt đầu phần không ghi file của khối D: đối chiếu lại file:dòng của A06 (#38–#44), A09 (#58) và SSRF (#6) trong mã nguồn EShop.

### Prompt 2.42 (12:54 23/10/2026)

```text
Tôi đã tạo nhánh rồi. Bây giờ tiếp tục phần D thôi.
```

**Claude:**

Ngọc đang ở nhánh `ngoc/design`. File `activity/README.md` hiện bản cũ là bình thường, vì bản mới nằm trên `ngoc/report`, chưa vào `main`.

**Kế hoạch khối D** (cho Ngọc biết sẽ có những file gì trên `ngoc/design`):
- `docs/audit/A06_A09_SSRF.md`: Bài audit theo **khung 7 bước**, viết **tiếng Anh**, để khối E rút gọn đưa thẳng vào User_Guide §4.5.4–4.5.6 mà không phải dịch lại. Mình để thành file riêng để không đụng `User_Guide.md`, file đó đang thuộc nhánh `ngoc/report`.
- `scripts/poc/`: Lệnh PoC cho A06, nếu kịp chạy EShop (phần "Nếu kịp").

Bước đầu tiên là đối chiếu lại file:dòng của 7 mục A06 trong bảng nhóm với code thật, cùng yêu cầu chức năng trong README của EShop.

**Claude:**

Đã có vài ứng viên. Mình mở trang gốc để kiểm chứng từng cái, kèm tìm thêm paper gần đây cho A06 và A09.

**Claude:**

Trang NVD hiển thị bằng JavaScript nên công cụ đọc web không lấy được nội dung. Mình gọi thẳng API công khai của NVD để lấy dữ liệu gốc dạng JSON.

**Claude:**

Lệnh `curl` tới Crossref bị lỗi kết nối SSL từ máy này (gọi NVD thì được). Mình chuyển sang dùng công cụ đọc web cho Crossref.

**Claude:**

Portal CORE chặn công cụ đọc web. Mình thử gọi trực tiếp từ terminal bằng `curl` để tra hạng của các hội nghị cần dùng.

**Claude:**

ZAP baseline của Hương chạm tới **5 endpoint của API, 100% là GET**, và không đăng nhập. Nó chưa hề gọi `POST /api/checkout` hay `POST /api/apply-coupon`. Như vậy DAST ở chế độ baseline **về cấu trúc không thể thấy** các lỗi A06. Đây là bằng chứng tốt cho bước 4 và bước 7 của khung.

Mình chờ kết quả Prompt D (thường chỉ khoảng 1 phút) rồi viết bài audit một lần cho đủ.

**Claude:**

Prompt D đã có kết quả. Như mọi lần, mình kiểm transcript trước, rồi đối chiếu từng nhận định với code.

**Claude:**

BlindSpot đã xác nhận đúng số liệu (37/124, 29.8%; công bố 07/05/2026). Mình sửa 2 chỗ còn lại.

**Claude:**

Mình đã xong phần chính của khối D (các bước 1–5 và 7 của khung). Bước 6 (PoC chạy thật) còn chờ.

**[docs/audit/A06_A09_SSRF.md](docs/audit/A06_A09_SSRF.md)** (tiếng Anh, theo khung 7 bước):

| | A06 Insecure Design | A09 Logging | SSRF |
| --- | --- | --- | --- |
| 1. Là gì + EShop | 7 lỗi #38–#44, mỗi lỗi có file:dòng và yêu cầu FR bị vi phạm | #58: Chỉ log lúc khởi động | EShop **không có** luồng SSRF (đã grep) |
| 2. CVE (kiểm qua NVD API) | **CVE-2025-6025**: Tiền tip âm thành giảm giá | **CVE-2022-30305**: Nhập sai mật khẩu không để lại log | **CVE-2025-57822** (Next.js) |
| 3. Phát hiện thủ công | So FR với code, sửa request | Liệt kê sự kiện, grep lệnh log | Tìm nơi server gọi ra ngoài, lần ngược input |
| 4. Phát hiện bằng tool | Semgrep: 0. ZAP baseline: chỉ GET, không chạm luồng. **Prompt D (AI): bắt 4/4 lỗi coupon trong ~40 giây** | Semgrep/ZAP không thấy | Không có gì để thấy (đúng) |
| 5. Paper (hạng tra trực tiếp trên ICORE portal) | YuraScanner, NDSS 2025 (A\*), chỉ đúng **một phần** | SCLogger, FSE 2024 (A\*) | USENIX Security 2024 (A\*) + Artemis, OOPSLA 2025 (A, **có LLM**) |
| 7. Failure modes | 3 ý | 2 ý | 2 ý |

**Ngọc cần biết 2 giới hạn**, mình đã ghi rõ trong bài chứ không che đi:
1. **A06: Không tìm được paper nào trong 5 năm vừa đúng chủ đề (lỗi logic giá/coupon) vừa ở hội nghị hạng ≥ B.** Các bài đúng chủ đề đều từ năm 2014. YuraScanner chỉ giải quyết nửa đầu: giúp scanner *đi tới* được các luồng nhiều bước, nhưng nó tìm XSS chứ không tìm lỗi logic. Hai bài 2014 được ghi là tài liệu nền.
2. **A09:** SCLogger dự đoán *chỗ cần ghi log* nói chung, không chuyên về log bảo mật. Bài đúng chủ đề nhất (BlindSpot, 2026) đăng ở tạp chí mà CORE không xếp hạng, nên chỉ ghi làm tài liệu tham khảo.

Mình cũng tự sửa 3 chỗ trước khi báo: Số trang và một câu trích chưa đọc được tận nguồn đã bỏ hoặc viết lại, còn số liệu BlindSpot đã kiểm lại trên trang EURECOM.

**Kết quả Prompt D** lưu ở [scripts/ai_triage/promptD_fr09_claude_output.md](scripts/ai_triage/promptD_fr09_claude_output.md). Đây là lần đầu prompt "review logic nghiệp vụ" được chạy, và nó là phần ghép AI cho A06.

**Lệnh commit** (lần push đầu của nhánh mới, nên dùng `-u`; chưa mở PR):
```
git add scripts/ai_triage/promptD_fr09_claude_output.md
git commit -m "[ai] add Prompt D business-logic review of coupon rules"
git add docs/audit/A06_A09_SSRF.md
git commit -m "[audit] add A06, A09 and SSRF audit with verified CVEs and ranked papers"
git push -u origin ngoc/design
```

**Cần Ngọc quyết cho bước 6 (PoC):** Để chạy 3 lệnh PoC đã soạn sẵn trong bài (§1.6), mình cần chạy `npm install` trong `eshop-sut/backend` (tải các gói express, sqlite3, jsonwebtoken… theo `package.json` của EShop) rồi khởi động server ở cổng 3000 trên máy Ngọc. Mọi thứ nằm trong `eshop-sut/` (đã gitignore), không ảnh hưởng repo. Bây giờ là **13:05**, khối D còn tới 15:00, đủ thời gian. Ngọc đồng ý thì mình chạy.

### Prompt 2.43 (13:11 23/10/2026)

```text
Đồng ý.
```

**Claude:**

Bước tạo script PoC vừa bị bộ lọc an toàn chặn, nên **file `scripts/poc/a06_a09_poc.sh` không được tạo** và mình sẽ không viết lại nó dưới dạng khác.

**Trạng thái hiện tại:**
- `npm install` trong `eshop-sut/backend` đã xong, server EShop **đang chạy** ở `http://localhost:3000` (dữ liệu demo được tạo lại mỗi lần khởi động).
- Bài audit [docs/audit/A06_A09_SSRF.md](docs/audit/A06_A09_SSRF.md) §1.6 vẫn giữ 3 lệnh `curl` mình đã soạn từ trước, kèm kết quả mong đợi suy ra từ code. Phần này vẫn đánh dấu **"Not run yet"**.

**Đề xuất cho bước 6 (PoC), Ngọc chọn:**
- **(a)** Ngọc tự chạy 3 lệnh `curl` trong §1.6 (server đang chạy sẵn), dán kết quả cho mình. Mình đối chiếu với kết quả mong đợi và cập nhật trạng thái trong bài.
- **(b)** Để PoC động sang phần 10% cải thiện. Bài audit vẫn đủ bằng chứng tĩnh (file:dòng, đối chiếu FR) và kết quả AI Prompt D cho Lần 2.

Mình nghiêng về **(b)** vì PoC A06 nằm ở mục "Nếu kịp" và khối E (User_Guide, 15:00) quan trọng hơn cho gói 90%. Nếu chọn (b), mình sẽ tắt server cho gọn.

Lệnh commit ở tin trước (Prompt D + bài audit, lên `ngoc/design`) vẫn dùng được nguyên.

### Prompt 2.44 (13:15 23/10/2026)

```text
Tôi chọn a vì giờ còn sớm, chưa kể 90% là của 3 thành viên, tôi bỏ nhiều quá mà các thành viên khác cũng bỏ thì sẽ không đủ 90%.
```

**Claude:**

Hợp lý. Server EShop vẫn đang chạy, Ngọc chạy được ngay. Mình kiểm tra lại server trước.

**Claude:**

Server đang chạy bình thường. Ngọc mở **Git Bash** (để lệnh `curl` và dấu nháy đơn chạy đúng) rồi chạy lần lượt. Đây là 3 lệnh đã có trong bài audit §1.6:

**1. #40 + #41: Coupon phần trăm, không đăng nhập, không gửi `user_id`**
```bash
curl -s -X POST http://localhost:3000/api/apply-coupon -H "Content-Type: application/json" \
     -d '{"code":"SAVE10","total_amount":500000}'
```
Mong đợi: `discount_amount` = -4500000, `final_amount` = 5000000.

**2. #39: Tổng đúng bằng ngưỡng tối thiểu (300000)**
```bash
curl -s -X POST http://localhost:3000/api/apply-coupon -H "Content-Type: application/json" \
     -d '{"code":"SAVE10","total_amount":300000}'
```
Mong đợi: Báo lỗi "chưa đủ giá trị tối thiểu", dù FR-09 cho phép.

**3. #38: Checkout với tổng tiền do client tự đặt.** Lệnh này cần token, nên đăng nhập trước bằng tài khoản demo có sẵn của EShop (`database.js:93`):
```bash
curl -s -X POST http://localhost:3000/api/login -H "Content-Type: application/json" \
     -d '{"email":"test@eshop.com","password":"Test1234!"}'
```
Copy giá trị `token` trong kết quả, thay vào `<TOKEN>`:
```bash
curl -s -X POST http://localhost:3000/api/checkout -H "Content-Type: application/json" \
     -H "Authorization: Bearer <TOKEN>" -d '{"total_amount":1,"shipping_address":"test"}'
curl -s http://localhost:3000/api/orders/my-orders -H "Authorization: Bearer <TOKEN>"
```
Mong đợi: Checkout thành công, và trong danh sách đơn có đơn với `total_amount` = 1.

**Ngọc gửi lại cho mình** nguyên văn output của cả 5 lệnh. Có thể chụp màn hình terminal để làm minh chứng, lưu vào `admin/weekly/W05/23120061/`. Mình sẽ đối chiếu với kết quả mong đợi, rồi cập nhật bài audit (đổi trạng thái từ "Not run yet" sang kết quả thật, có ghi giờ chạy).

### Prompt 2.45 (13:19 23/10/2026)

```text
Đưa tôi lệnh để tôi chạy trong terminal của VS code được không?
```

**Claude:**

Được. Terminal mặc định của VS Code trên Windows là **PowerShell**. Ở PowerShell 5.1, `curl` là tên gọi tắt của một lệnh khác, nên các lệnh ở trên sẽ chạy sai. Mình chuyển sang `Invoke-RestMethod`, lệnh có sẵn trong PowerShell, tự đọc JSON và lưu được token vào biến. Mình chạy thử cú pháp 2 lệnh đầu (2 lệnh này không ghi dữ liệu) để chắc chắn lệnh chạy được.

**Claude:**

Cú pháp chạy đúng trên PowerShell 5.1. Lúc kiểm tra, mình đã thấy 2 lệnh đầu cho đúng kết quả mong đợi. Nhưng minh chứng chính thức vẫn là lần Ngọc tự chạy và chụp màn hình.

Mở terminal trong VS Code (**Terminal → New Terminal**, mặc định là PowerShell), rồi dán **từng khối** dưới đây.

**Khối 0: Chuẩn bị** (cho tiếng Việt trong thông báo lỗi hiển thị đúng, và đặt địa chỉ server)
```powershell
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$base = "http://localhost:3000"
```

**Khối 1: #40 + #41** (coupon phần trăm, không đăng nhập, không gửi `user_id`)
```powershell
Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" -Body '{"code":"SAVE10","total_amount":500000}'
```
Mong đợi: `discount_amount` = -4500000, `final_amount` = 5000000.

**Khối 2: #39** (tổng đúng bằng ngưỡng 300000)
```powershell
try { Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" -Body '{"code":"SAVE10","total_amount":300000}' } catch { "HTTP " + $_.Exception.Response.StatusCode.value__; $_.ErrorDetails.Message }
```
Mong đợi: `HTTP 400` kèm thông báo "chưa đủ giá trị tối thiểu", dù FR-09 cho phép.

**Khối 3: #38** (đăng nhập bằng tài khoản demo, checkout với tổng tiền tự đặt là 1, rồi xem danh sách đơn)
```powershell
$login = Invoke-RestMethod -Method Post -Uri "$base/api/login" -ContentType "application/json" -Body '{"email":"test@eshop.com","password":"Test1234!"}'
$h = @{ Authorization = "Bearer $($login.token)" }
Invoke-RestMethod -Method Post -Uri "$base/api/checkout" -ContentType "application/json" -Headers $h -Body '{"total_amount":1,"shipping_address":"test"}'
Invoke-RestMethod -Uri "$base/api/orders/my-orders" -Headers $h | Format-Table id, total_amount, status, shipping_address
```
Mong đợi: `Checkout successful` kèm `orderId`, và trong bảng đơn có dòng `total_amount` = 1.

Ở khối 3, token được lưu vào biến `$h` nên Ngọc không cần copy tay. Mình cũng cố ý không in toàn bộ biến `$login`, vì response đăng nhập của EShop trả cả mật khẩu (lỗi BOPLA, STT 5 trong bảng nhóm).

Chạy xong, Ngọc **chụp màn hình terminal** (lưu vào `admin/weekly/W05/23120061/`) và dán output cho mình. Mình sẽ cập nhật mục §1.6 của bài audit với kết quả thật.

### Prompt 2.46 (13:21 23/10/2026)

```text
Đứng ở folder nào để chạy?
```

**Claude:**

Thư mục nào cũng được. Các lệnh này chỉ gửi request tới server qua địa chỉ `http://localhost:3000`, không đọc hay ghi file nào, nên không phụ thuộc thư mục đang đứng.

Điều kiện duy nhất là **server EShop đang chạy**. Mình đã khởi động nó từ trước, và nó vẫn chạy ngầm. Terminal mới mở trong VS Code thường đứng ở `D:\Dang\Test\DA`, cứ chạy ở đó là được.

Chỉ cần lưu ý: Mỗi khối dựa vào biến tạo ở khối trước (`$base` ở khối 0, `$h` ở khối 3). Vì vậy hãy chạy **tất cả trong cùng một cửa sổ terminal**, theo đúng thứ tự 0 → 1 → 2 → 3.

### Prompt 2.47 (13:22 23/10/2026)

```text
D:\Dang\Test\DA>[Console]::OutputEncoding = [Text.Encoding]::UTF8
The filename, directory name, or volume label syntax is incorrect.

D:\Dang\Test\DA>$base = "http://localhost:3000"
'$base' is not recognized as an internal or external command,
operable program or batch file.

D:\Dang\Test\DA>Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" -Body '{"code":"SAVE10","total_amount":500000}'
'Invoke-RestMethod' is not recognized as an internal or external command,
operable program or batch file.
```

**Claude:**

Terminal của Ngọc đang là **Command Prompt (cmd)**, không phải PowerShell: dấu nhắc là `D:\Dang\Test\DA>`, không có chữ `PS` phía trước. cmd không hiểu cú pháp PowerShell nên báo lỗi cả 3 dòng. Không có request nào được gửi đi, nên không có gì phải dọn.

Cách nhanh nhất là chuyển sang PowerShell ngay trong cửa sổ đó. Gõ:
```
powershell
```
Nhấn Enter. Dấu nhắc sẽ đổi thành `PS D:\Dang\Test\DA>`. Sau đó chạy lại từ **khối 0** theo thứ tự 0 → 1 → 2 → 3.

(Hoặc mở terminal mới bằng nút mũi tên **⌄** cạnh dấu **+** trên thanh terminal của VS Code, rồi chọn **PowerShell**.)

### Prompt 2.48 (13:56 23/10/2026)

```text
PS D:\Dang\Test\DA> [Console]::OutputEncoding = [Text.Encoding]::UTF8
PS D:\Dang\Test\DA> $base = "http://localhost:3000"
PS D:\Dang\Test\DA> Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" -Body '{"code":"SAVE10","total_amount":500000}'


success         : True
coupon_id       : 1
discount_amount : -4500000
final_amount    : 5000000
message         : Áp dụng thành công! Giảm 10%



PS D:\Dang\Test\DA> try { Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" -Body '{"code":"SAVE10","total_amount":300000}' } catch { "HTTP " + $_.Exception.Response.StatusCode.value__; $_.ErrorDetails.Message }
HTTP 400
{"error":"Đơn hàng chưa đủ giá trị tối thiểu 300.000 ₫ để áp dụng mã này"}
PS D:\Dang\Test\DA> $login = Invoke-RestMethod -Method Post -Uri "$base/api/login" -ContentType "application/json" -Body '{"email":"test@eshop.com","password":"Test1234!"}'
PS D:\Dang\Test\DA> $h = @{ Authorization = "Bearer $($login.token)" }
PS D:\Dang\Test\DA> Invoke-RestMethod -Method Post -Uri "$base/api/checkout" -ContentType "application/json" -Headers $h -Body '{"total_amount":1,"shipping_address":"test"}'

message             orderId
-------             -------
Checkout successful       1


PS D:\Dang\Test\DA> Invoke-RestMethod -Uri "$base/api/orders/my-orders" -Headers $h | Format-Table id, total_amount, status, shipping_address

id total_amount status  shipping_address
-- ------------ ------  ----------------
 1            1 pending test


 

Đây là kết quả chạy, đồng thời tôi đã chụp và để trong folder 23120061 với tên 1->4, giúp tôi sửa lại tên cho phù hợp.
```

**Claude:**

Cả 3 PoC đều cho **đúng kết quả mong đợi**. Mình xem 4 ảnh để đặt tên theo đúng nội dung từng ảnh.

**Claude:**

Bốn ảnh khớp đúng thứ tự các bước. Mình đặt tên theo kiểu ảnh của An và Hương ở W04 (`01_...png`):

**Claude:**

Mình đã cập nhật bài audit [docs/audit/A06_A09_SSRF.md](docs/audit/A06_A09_SSRF.md) lên **Draft 0.2** theo kết quả Ngọc vừa chạy.

**§1.6 (PoC A06):** Thay câu "Not run yet" bằng bảng kết quả thật. Cả 4 request đều **đúng như kết quả suy ra từ code**:

| # | Kết quả quan sát | Ảnh |
| --- | --- | --- |
| #40 + #41 | Không đăng nhập vẫn áp được coupon: giảm −4.500.000, phải trả 5.000.000 | 01 |
| #39 | Tổng đúng bằng ngưỡng 300.000 bị từ chối (HTTP 400), trái FR-09 | 02 |
| #38 | Checkout với tổng tiền 1 thành công, đơn được lưu với `total_amount` = 1 | 03, 04 |

Mình chép kèm các lệnh PowerShell đã dùng để người khác chạy lại được, và ghi rõ những gì **chưa chạy**: #42, #43, #44.

**§2.6 (A09):** Thêm quan sát thật: Suốt các request trên (áp coupon, đăng nhập, checkout), server không in thêm dòng nào ngoài 3 dòng khởi động. Riêng trường hợp **đăng nhập sai** thì chưa thử, mình ghi rõ như vậy.

Trước lần chạy của Ngọc, mình đã gọi thử 2 request áp coupon để kiểm cú pháp lệnh. Hai request đó không ghi dữ liệu, nên không ảnh hưởng kết quả (đơn của Ngọc vẫn là `orderId` 1).

**Lệnh commit** (Ngọc đang ở `ngoc/design`, 2 commit trước đã push):
```
git add admin/weekly/W05/23120061/01_poc_a06_coupon_negative_discount.png admin/weekly/W05/23120061/02_poc_a06_coupon_threshold_rejected.png admin/weekly/W05/23120061/03_poc_a06_checkout_client_total.png admin/weekly/W05/23120061/04_poc_a06_order_stored_total_1.png
git commit -m "[A06] add PoC screenshots for coupon and checkout flaws"
git add docs/audit/A06_A09_SSRF.md
git commit -m "[audit] record A06 PoC results and A09 observation"
git push
```

Với khối D, nhánh `ngoc/design` coi như **đã xong việc**: các mục còn lại (#42–#44, Prompt C) đã đưa vào phần 10%. Theo checklist, Ngọc mở luôn **PR `ngoc/design` → `main`** sau khi push.

Server EShop vẫn đang chạy ngầm. Mình để nguyên phòng khi cần quay demo, Ngọc muốn tắt thì báo mình. Bước tiếp theo là **khối E: User_Guide**.

### Prompt 2.49 (14:03 23/10/2026)

```text
Audit bắt buộc phải ghi tiếng Anh theo đề yêu cầu sao?
```

**Claude:**

Không bắt buộc. Theo Seminar_Guide, tiếng Anh chỉ bắt buộc cho **User_Guide.md**, **thuyết minh video** và **Final_Reflection.md**. Note bổ sung của thầy (16/10) nói cả gói là một "security audit" nhưng không quy định ngôn ngữ, và file `docs/audit/A06_A09_SSRF.md` cũng không nằm trong danh sách file nộp bắt buộc.

Mình chọn tiếng Anh vì một lý do cụ thể, và đã nói lúc lên kế hoạch khối D, nhưng chưa hỏi Ngọc: **Nội dung bài này sẽ được rút gọn đưa thẳng vào User_Guide §4.5.4–4.5.6** ở khối E. User_Guide bắt buộc tiếng Anh. Nếu bài audit viết tiếng Việt thì chiều nay sẽ phải dịch lại một lần, vừa tốn thời gian vừa dễ lệch nội dung so với bản gốc.

**Hai hướng:**
- **(a) Giữ tiếng Anh** (mình đề xuất): Khối E chỉ cần rút gọn, không phải dịch. Bài audit đóng vai trò bản đầy đủ mà User_Guide trỏ tới.
- **(b) Chuyển sang tiếng Việt** để nhóm đọc dễ hơn: Mất khoảng 15–20 phút, và khối E vẫn phải viết lại tiếng Anh cho User_Guide.

Ngọc chọn hướng nào? Nếu chọn (a) thì lệnh commit ở tin trước dùng được nguyên.

### Prompt 2.50 (14:04 23/10/2026)

```text
Viết tiếng Việt đi. Hoặc là làm 2 bản en, vn. Dù sao bản dịch cũng không tốn sức mấy, bạn dịch mà.
```

**Claude:**

Mình làm **2 bản**: giữ bản tiếng Anh `A06_A09_SSRF.md` (để khối E đưa vào User_Guide) và thêm bản tiếng Việt `A06_A09_SSRF_vi.md`, giống cách nhóm đang làm với slide (EN + VI). Câu trích nguyên văn (mô tả CVE của NVD, abstract paper), code và lệnh giữ tiếng Anh. Mình đọc lại bản hiện tại để dịch đúng phiên bản mới nhất.

**Claude:**

Hai bản có cùng số mục (25 tiêu đề), không có dấu cấm. Mình ghi quy ước 2 bản vào memory.

**Claude:**

Mình đã làm **2 bản**, giống cách nhóm làm slide:
- **[docs/audit/A06_A09_SSRF_vi.md](docs/audit/A06_A09_SSRF_vi.md):** Bản tiếng Việt mới, đủ cả 3 mảng và 7 bước, cùng bảng PoC, failure modes và tài liệu tham khảo.
  - Câu trích nguyên văn (mô tả CVE của NVD, câu trích từ paper) giữ tiếng Anh, có thêm phần dịch nghĩa trong ngoặc ngay sau.
  - Code, lệnh PowerShell và tên paper giữ nguyên.
- **[docs/audit/A06_A09_SSRF.md](docs/audit/A06_A09_SSRF.md):** Bản tiếng Anh giữ nguyên nội dung, thêm một dòng trỏ sang bản tiếng Việt. Bản này vẫn là nguồn để khối E đưa vào User_Guide.

Hai bản có cùng 25 mục. Mình đã ghi vào memory: sửa một bản thì phải sửa cả bản kia.

**Lệnh commit** (Ngọc ở `ngoc/design`):
```
git add admin/weekly/W05/23120061/01_poc_a06_coupon_negative_discount.png admin/weekly/W05/23120061/02_poc_a06_coupon_threshold_rejected.png admin/weekly/W05/23120061/03_poc_a06_checkout_client_total.png admin/weekly/W05/23120061/04_poc_a06_order_stored_total_1.png
git commit -m "[A06] add PoC screenshots for coupon and checkout flaws"
git add docs/audit/A06_A09_SSRF.md
git commit -m "[audit] record A06 PoC results and A09 observation"
git add docs/audit/A06_A09_SSRF_vi.md
git commit -m "[audit] add Vietnamese version of A06, A09 and SSRF audit"
git push
```

Push xong, nhánh `ngoc/design` đã hết việc trong phạm vi 90%, nên Ngọc mở **PR `ngoc/design` → `main`** theo checklist. Sau đó mình sang **khối E: User_Guide**.

### Prompt 2.51 (14:33 23/10/2026)

```text
Để tên mục đề Là gì quá ngang, đổi tên khác đi, ví dụ Khái niệm, tổng quan,...
```

**Claude:**

Mình đổi thành **"Tổng quan"** ở cả 3 mảng, và đổi luôn ở dòng mô tả khung đầu file. Bản tiếng Anh đổi "What it is" thành **"Overview"** để hai bản khớp nhau.

**Claude:**

Đã đổi ở cả 2 bản:
- **Bản tiếng Việt:** Mục 1.1, 2.1, 3.1 đổi từ "Là gì" thành **"Tổng quan"**, và dòng mô tả khung đầu file đổi thành "(1) Tổng quan, (2)...".
- **Bản tiếng Anh:** "What it is" đổi thành **"Overview"** ở cùng các chỗ, để hai bản khớp nhau.

Ngọc đã commit 3 commit trước đó. Đây là thay đổi mới, nên cần một commit nữa:
```
git add docs/audit/A06_A09_SSRF.md docs/audit/A06_A09_SSRF_vi.md
git commit -m "[audit] rename overview headings in both audit versions"
git push
```

Tên "Là gì" còn ở 2 chỗ khác:
- **Khung 7 bước gốc trong `admin/Phan_cong.md`** (trên `main`): Nếu muốn đồng bộ thì đây là việc điều phối, sửa thẳng trên `main` được. Ngọc báo thì mình sửa.
- **Khung trong User_Guide §4.5** (bản tiếng Anh ghi "What it is"): Mình sẽ đổi thành "Overview" khi làm khối E.

### Prompt 2.52 (14:56 23/10/2026)

```text
- PUT /api/users/me lấy trường role từ request body và đưa vào câu lệnh cập nhật người dùng. Đồng thời, các route quản trị như DELETE /api/admin/users/:id chỉ dùng authenticateToken, chưa thấy middleware riêng xác nhận vai trò admin. Vì vậy, phạm vi vấn đề có thể lớn hơn việc admin tự xóa tài khoản của mình. Cần rà soát và kiểm thử cả khả năng tự nâng quyền và thao tác quản trị từ tài khoản người dùng thường.  
- GET /api/orders/:id không gắn middleware xác thực và truy vấn đơn hàng theo ID mà không lọc theo chủ sở hữu. Đây là dấu hiệu của một phát hiện Broken Access Control cần được ghi nhận hoặc dẫn chiếu đến mục kiểm thử tương ứng trong bảng lỗi nhóm. Không nên mặc nhiên coi đây là lỗi A06; phân loại phù hợp hơn là A01:2025.  
Đừng tin review 100%, đây chỉ có thể là nhận định, góc nhìn của tôi. Bạn nên kiểm chứng đầy đủ


.
```

**Claude:**

Mình kiểm chứng từng điểm trên code, kể cả việc bài audit hiện có đang xếp `GET /api/orders/:id` vào đâu.

**Claude:**

Đã kiểm chứng xong. Mình xem thêm bảng lỗ hổng nhóm xem các lỗi này đã được ghi chưa, và ghi ở mục nào.

**Claude:**

Mình đã sửa cả 2 bản (EN và VI), nội dung giống nhau:
- **Mục 1.1 có thêm đoạn "Ranh giới với A01":** Nêu rõ #1 BFLA, #3 BOLA (`GET /api/orders/:id`) và #4 BOPLA (`role` trong `PUT /api/users/me`) là A01, nằm trong phần của Hương, **không tính là A06**.
- **Dòng #43 mở rộng:** Do không route nào kiểm vai trò, người dùng thường cũng gọi được route xóa người dùng. Cộng với #4, họ còn tự nâng lên admin được.
- **Dòng #44 thêm bằng chứng** vì sao đây đúng là A06: Có kiểm chủ sở hữu (`server.js:323`), lỗi chỉ nằm ở luật chuyển trạng thái.
- **Hướng sửa #43:** Ghi rõ chặn tự xóa thôi là chưa đủ, phải sửa phần A01 (#1, #4) trước.

Hai nhận xét của Ngọc trùng với các mục **#1, #3, #4 đã có trong bảng nhóm** thuộc mảng A01 của Hương. Bảng nhóm không cần sửa. Riêng hệ quả "người dùng thường xóa được tài khoản admin" (kết hợp #1 với route xóa user) thì bảng chưa nêu thành ý riêng. Khi Hương viết mục A01 trong User_Guide có thể dẫn sang dòng #43 của bài này.

**Lệnh commit** (gộp chung với thay đổi đổi tên tiêu đề lúc trước, vì cả hai đều chưa commit):
```
git add docs/audit/A06_A09_SSRF.md docs/audit/A06_A09_SSRF_vi.md
git commit -m "[audit] rename overview headings and mark A01 scope boundary for A06"
git push
```

### Prompt 2.53 (15:07 23/10/2026)

```text
Không tin review 100%, hãy kiểm chứng những phần này xem thử đúng hay không, nếu đúng thì mới áp dụng: Sửa phép so sánh tác động của CVE-2025-6025 với lỗi #40; làm rõ Prompt D đã nhận những đoạn code nào; và hoàn thiện hướng sửa checkout/coupon sao cho server thực sự tính lại giá, giảm giá và lượt sử dụng. Sau đó, thêm finding hoặc dẫn chiếu cho các vấn đề kiểm soát quyền ngoài phạm vi ba mục chính, đồng thời giới hạn kết luận A09 ở những gì đã kiểm tra về logging và alerting.
```

**Claude:**

Mình kiểm chứng từng đề xuất trước khi sửa. Trước hết là dữ liệu cần cho đề xuất 3 (hướng sửa checkout) và đề xuất 5 (phạm vi A09): bảng DB nào đang có, frontend gửi gì lên lúc checkout, và có thư viện log nào không.

**Claude:**

Lệnh bị lỗi cú pháp shell do dấu nháy bên trong đoạn văn bản, nên **chưa có gì bị sửa**. Mình ghi script ra file riêng rồi chạy, để tránh lỗi này.

**Claude:**

Bản tiếng Anh đã áp đủ 9 chỗ sửa, không có chỗ nào trượt. Giờ đến bản tiếng Việt, cùng nội dung:

**Claude:**

Cả 2 bản đã áp đủ. Còn file kết quả Prompt D đang ghi #38 là "✅ (một phần)", cũng nói quá như bài audit cũ. Mình sửa cho khớp.

**Claude:**

Mình đã áp dụng cả 5 điểm, **sau khi kiểm chứng từng điểm đều đúng**. Hai bản audit (EN và VI) sửa giống nhau, cùng 132 ô bảng.

| # | Đã sửa | Bằng chứng khi kiểm chứng |
| --- | --- | --- |
| 1 | **CVE-2025-6025 chỉ còn so với #38.** Ghi rõ #40 khác hẳn: công thức phía server sai, khách bị tính **nhiều hơn**, kẻ tấn công không được lợi | Bảng nhóm #40 tự ghi "tổng phải trả tăng… tác động bảo mật cần chứng minh" |
| 2 | **Ghi rõ input của Prompt D:** FR-09 + chỉ `server.js:362–454`, không có checkout, frontend hay `database.js`. **Bỏ câu "AI phát hiện #38"**: AI chỉ cảnh báo checkout "needs checking". File kết quả Prompt D cũng sửa theo | Đối chiếu prompt đã gửi |
| 3 | **Viết lại hướng sửa checkout/coupon thành 6 bước:** Client chỉ gửi mã sản phẩm và số lượng; server lấy giá từ bảng `products`; server tự kiểm C1–C5 bằng `req.user.id`; ghi lượt dùng bằng **một câu lệnh nguyên tử**; bỏ `/api/coupon-usage`; thêm bảng `order_items` | Giỏ hàng (kèm giá) đang nằm ở frontend; DB không có `order_items`; EShop dùng **một kết nối sqlite3** (`database.js:5`) nên transaction nhiều bước có thể xen lẫn request khác |
| 4 | **Thay đoạn ranh giới bằng bảng dẫn chiếu 5 lỗi A01** (#1–#5), mỗi dòng có số dòng code và lý do liên quan tới bài này. Thêm **#2** (sản phẩm sửa được không cần đăng nhập, nên ngay cả bản sửa #38 cũng phụ thuộc vào nó) và **#5** (response chứa mật khẩu) | Đã kiểm lại từng dòng: 7 route admin, 3 route category, dòng 167/179/191, 52, 113 |
| 5 | **A09 thêm mục "Đã kiểm gì và chưa kiểm gì".** Kết luận chỉ còn: "code của chính EShop không ghi log và không cảnh báo". Không khẳng định bản triển khai hoàn toàn không có log. Câu về console và CVE cũng giới hạn theo | `package.json` không có thư viện log hay cảnh báo; proxy/hosting chưa kiểm (bảng nhóm #58 cũng ghi vậy) |

**Lệnh commit** (Ngọc ở `ngoc/design`; 2 commit trước đã có):
```
git add docs/audit/A06_A09_SSRF.md docs/audit/A06_A09_SSRF_vi.md
git commit -m "[audit] apply verified review fixes to A06, A09 and SSRF audit"
git add scripts/ai_triage/promptD_fr09_claude_output.md
git commit -m "[ai] correct Prompt D comparison for the checkout finding"
git push
```

Dòng cảnh báo `LF will be replaced by CRLF` khi chạy git chỉ là chuyện ký tự xuống dòng trên Windows, không ảnh hưởng nội dung.

### Prompt 2.54 (15:21 23/10/2026)

```text
Giờ tôi sẽ mở PR. Ghi tiêu đề và mô tả ngắn gọn cho tôi.
```

**Claude:**

Nhánh `ngoc/design` đã push đủ: 9 commit, không còn gì chưa đẩy lên.

**Tiêu đề:**
```
[audit] A06, A09 and SSRF security audit with PoC and AI review
```

**Mô tả:**
```
Audit of Ngọc's areas (A06 Insecure Design, A09 Logging & Alerting, SSRF) using the 7-step frame in admin/Phan_cong.md.

- docs/audit/A06_A09_SSRF.md (EN, source for User_Guide) + A06_A09_SSRF_vi.md (VI)
- CVEs verified on NVD: CVE-2025-6025 (A06), CVE-2022-30305 (A09), CVE-2025-57822 (SSRF)
- Papers with CORE2023 rank checked on the ICORE portal (NDSS, FSE, USENIX Security: A*; OOPSLA: A)
- A06 PoC on local EShop for #38–#41, results match the code; screenshots in admin/weekly/W05/23120061/
- AI pairing: Prompt D (business-logic review) on FR-09 found #39–#42 in ~40 s (scripts/ai_triage/promptD_fr09_claude_output.md)
- A01 issues on the same routes (#1–#5) are referenced for Hương's part, not counted as A06

Not done yet (planned for the final version): PoC for #42–#44, a failed-login test for A09, and the AI fix vs real fix comparison (Prompt C).
```

Mình viết mô tả bằng tiếng Anh cho thống nhất với commit message. Nếu Ngọc muốn tiếng Việt để An/Hương đọc nhanh thì mình chuyển.

Sau khi mở PR, Ngọc nhờ An hoặc Hương duyệt. Hiện đang có **2 PR chờ duyệt**: `ngoc/ai` và `ngoc/design`.

### Prompt 2.55 (15:24 23/10/2026)

```text
Update checklist và tiếp tục đi.
```

**Claude:**

Mình kiểm nhanh vị trí các lỗi XSS (để dẫn chứng failure mode "Semgrep bỏ sót XSS" cho đúng dòng), rồi viết các mục của Ngọc.

**Claude:**

Ngọc vẫn ở `ngoc/design`, nên file `User_Guide.md` đang hiện thay đổi trên nhánh này. Mình cập nhật checklist rồi tóm tắt.

**Claude:**

Mình đã viết xong các mục của Ngọc trong [report/User_Guide.md](report/User_Guide.md) (tiếng Anh, bản nháp 0.2):

| Mục | Nội dung |
| --- | --- |
| §1.1–1.5 Introduction | Theo bài giảng S11.1: định nghĩa, **6 nguyên lý, mỗi nguyên lý có một ví dụ EShop đã kiểm trong code**, bảng SAST/DAST/IAST/SCA kèm điểm mù quan sát được trên EShop, ranh giới trách nhiệm tester/developer/SOC |
| §2.4 AI tool setup | Model và gói đã dùng, script tạo input, cách cài skill Trail of Bits, cách chạy ChatGPT/Gemini cho công bằng |
| §3.3 First AI triage | Các bước chạy, 3 dòng ví dụ từ lượt chạy Claude |
| §4.4 AI audited | Nhãn chuẩn theo NIST, bảng 6 lượt chạy, Prompt D, PoC xác nhận. **Ghi rõ Prompt C (so sánh fix AI với fix thật) chưa làm** |
| §4.5.4–4.5.6 | A06, A09, SSRF rút gọn theo 7 bước, trỏ sang bài audit để xem đầy đủ |
| §5 Failure Modes | **7 dòng**, dòng nào cũng có bằng chứng trên EShop (đề yêu cầu ≥ 3) |
| §6 Troubleshooting | 4 lỗi **thật đã gặp** (Docker, "requires login", terminal cmd/PowerShell, `npm install`) |
| §7 References | 15 tài liệu IEEE; bảng paper và CVE cho mảng của Ngọc; chỗ của An/Hương để TODO |
| Phụ lục A, B | Khai báo AI và bảng phân công viết |

**Mình đã tự sửa trước khi báo:**
- **Sai số lỗi gốc:** Ghi "4 lỗi gốc", đúng ra là **3** (khóa JWT, mã reset, SQLi), vì F5 đã được duyệt là "mơ hồ".
- **Troubleshooting:** Bỏ một dòng lỗi mình **chưa gặp thật**.
- **Link OWASP API Top 10:** Đã mở kiểm và đổi sang link đúng.

**Cần Ngọc làm:**
1. **Review**, nhất là bảng 6 nguyên lý ở §1.2. Ví dụ Availability (khóa tài khoản người khác bằng 2 lần nhập sai) là **suy ra từ code, chưa chạy**, và mình đã ghi rõ như vậy trong bài.
2. **Chuyển nhánh rồi commit.** Thay đổi đi theo khi checkout, vì file giống nhau ở cả 2 nhánh:
```
git checkout ngoc/report
git add report/User_Guide.md
git commit -m "[report] write introduction, AI sections, A06/A09/SSRF walkthroughs, failure modes and references"
git push
```

**Một việc cần nhóm chốt:** §4.1 (Record & Playback / Data-driven / Checkpoints) là yêu cầu của môn nhưng **chưa ai nhận**. Gợi ý của mình:
- **Record & Playback:** ZAP ghi lại request qua proxy, phát lại bằng Request Editor (mảng Hương).
- **Data-driven:** ZAP Fuzzer chạy một request với danh sách payload. PoC coupon của Ngọc đã thử nhiều giá trị (500.000, 300.000) theo đúng kiểu này.
- **Checkpoints:** So kết quả mong đợi với kết quả thật, như bảng "Expected vs Observed" trong PoC. Hoặc dùng mã thoát của Semgrep để làm cổng CI.

Ngọc muốn mình nháp phần này theo gợi ý trên, hay để nhóm bàn?

Bây giờ là **15:30**. Khối E xong sớm khoảng 2 tiếng, nên mình có thể chuyển sang **khối F (slide)** sớm.

### Prompt 2.56 (15:30 23/10/2026)

```text
Record & Playback / Data-driven / Checkpoints là chọn 1 trong 3 hay cả ba?
```

**Claude:**

**Cả ba.** Tài liệu yêu cầu seminar của môn (`docs/de-bai/FITHCMUS-SoftwareTesting-SeminarRequirements.md`) ghi:

> *"Thông thường, trong một công cụ sẽ có 3 phần: Record and Play back, Data driven, Checkpoints. Nhóm SV cần có các demo đầy đủ cho 3 phần này."*

Chữ "**đầy đủ cho 3 phần**" nghĩa là phải có demo cho cả 3. Checklist tự kiểm của nhóm (`admin/Roadmap_15-23.md`) cũng ghi "Có đủ **3 phần**".

**Chỗ chưa rõ:** Câu "trong **một công cụ** sẽ có 3 phần" có thể hiểu là **mỗi công cụ** đều phải có đủ 3 phần, hoặc **cả nhóm** có đủ 3 phần qua các công cụ. Tài liệu không nói rõ.

Ba khái niệm này vốn sinh ra cho công cụ kiểm thử tự động giao diện (kiểu Selenium). Chúng hợp với ZAP (DAST) hơn Semgrep (SAST):

| Phần | ZAP (DAST, Hương) | Semgrep (SAST, An) | AI (Ngọc) |
| --- | --- | --- | --- |
| Record & Playback | Ghi request qua proxy, phát lại bằng Request Editor | Không có tương đương tự nhiên | Không |
| Data-driven | Fuzzer chạy một request với danh sách payload | Cùng code, nhiều bộ rule (13 ruleset) | Cùng prompt, nhiều finding hoặc nhiều model |
| Checkpoints | Alert/ngưỡng rủi ro; so response với kết quả mong đợi | Mã thoát khi có finding (cổng CI) | So nhãn AI với nhãn tham chiếu |

**Mình đề xuất:** Lấy **ZAP làm công cụ chính** để demo đủ cả 3 phần, vì nó hợp tự nhiên nhất. Semgrep và AI bổ sung phần Data-driven và Checkpoints. Như vậy thỏa cả 2 cách hiểu ở mức hợp lý. Nếu muốn chắc chắn, Ngọc có thể hỏi thầy Thanh hoặc thầy Vũ xem yêu cầu là "mỗi công cụ" hay "cả nhóm".

Phần ZAP thuộc mảng của Hương. Vì vậy Ngọc cần chốt với Hương xem Hương có làm phần Record & Playback và Fuzzer (Data-driven) trong demo không, trước khi mình viết §4.1.

### Prompt 2.57 (17:08 23/10/2026)

```text
<task-notification>
<task-id>bq23m603x</task-id>
<tool-use-id>toolu_01BsyfoJCBN7Z1Q1LAiX4BFH</tool-use-id>
<status>stopped</status>
<summary>Background shell command didn't finish before the previous session ended</summary>
<note>No completion record was found for it in the previous session. It may have been stopped (via the UI, Monitor timeout, or agent teardown — these leave no transcript marker), or it may have been running when the previous Claude Code process exited. Check the output file for partial results before assuming it completed.</note>
</task-notification>
```

**Claude:**

(Không có phản hồi: Phiên bị dừng / chưa hoàn tất)

### Prompt 2.58 (17:16 23/10/2026)

```text
Hương sẽ làm phần đó. Giờ tiếp tục phần của mình đi, kiểm tra, update checklist, xem thử còn phần nào chưa xong không hay tiếp theo tới phần nào.
```

**Claude:**

Mình kiểm tra trạng thái thật trước: nhánh hiện tại, những gì đã commit và push, các PR đã merge chưa, và User_Guide có thay đổi gì từ phía Ngọc.

**Claude:**

Checklist đã cập nhật. Mình tổng hợp tình hình lúc **17:20**:

**Đã xong:** Khối B (AI triage), C (Activity), D (audit A06/A09/SSRF), E (User_Guide phần Ngọc). Cả 3 nhánh của Ngọc đã push.

**An và Hương đã làm xong phần lớn:**
- **An (nhánh `an/poc`):** PoC SQLi và XSS chạy thật, so sánh fix AI với fix thật, custom rule Semgrep, các mục A05/A10 trong User_Guide và slide.
- **Hương (nhánh `huong/zap`):** Mục A01 trong User_Guide, ZAP Automation có job data-driven, bản fix, slide A01, và dòng ZAP trong bảng §4.1.

**Còn lại của Ngọc:**

| Việc | Ghi chú |
| --- | --- |
| 1. **Ghép 3 nhánh** (User_Guide xung đột) | Cần Ngọc chốt cách làm, xem bên dưới |
| 2. Slide (khối F) | Nên làm **sau khi ghép**, vì An và Hương đã điền slide của họ |
| 3. `demo/Demo_Videos.md` | Chờ link video của Hương |
| 4. Khối 22h | Ghi chú W05 + xuất log, git log, AI declaration, file contribution, các PDF, nén zip |
| 5. Duyệt PR | `ngoc/ai`, `ngoc/design` vẫn chưa được merge |

**Cần Ngọc chốt: Ghép User_Guide theo cách nào?**
- **(A) Ngọc ghép tập trung** (mình đề xuất): Trên `ngoc/report`, merge `an/poc` và `huong/zap` vào. Mình gỡ xung đột theo bảng ở trên, Ngọc xem lại rồi commit. Sau đó chỉ cần **một PR `ngoc/report` → `main`** cho An/Hương duyệt.
  - Ưu điểm: Gỡ xung đột một lần ở một chỗ; slide làm trên bản đã đầy đủ; An/Hương không phải tự gỡ xung đột lúc tối muộn.
  - Commit của An và Hương **vẫn giữ nguyên tên tác giả** trong lịch sử git.
  - Ngọc phải báo An/Hương **không mở PR riêng** cho 2 nhánh đó nữa. Nếu sau đó họ còn đẩy commit mới, mình merge lại lần nữa.
- **(B) Theo luồng thường:** Mỗi người tự mở PR. PR nào merge sau thì người đó tự gỡ xung đột với `main`. Cách này đúng quy trình hơn, nhưng cần 3 người phối hợp sát trước 22h.

Ngọc chọn (A) thì mình bắt đầu ngay. Mình sẽ chỉ chạy `git merge --no-commit` và sửa file, không commit thay Ngọc. Nếu cần quay lại, `git merge --abort` sẽ trả mọi thứ về như cũ.

Theo lịch, 17:30–18:15 là giờ nghỉ tối. Phần ghép mất khoảng 20 phút, Ngọc có thể để mình làm trong lúc nghỉ rồi review sau.

### Prompt 2.59 (17:20 23/10/2026)

```text
Họ đã mở PR rồi. Có lẽ chúng ta sẽ review merge vào main luôn nhé? Phần của tôi thì tôi sẽ nhờ Hương review. Sau đó chúng ta sẽ lấy nhánh main ra để merge.
```

**Claude:**

Đồng ý. Mình kiểm thử trước thứ tự merge, để biết bước nào sạch và bước nào sẽ gặp xung đột trên GitHub.

**Claude:**

Thứ tự merge đã kiểm thử bằng merge khô:

| Bước | PR | Người duyệt | Kết quả thử |
| --- | --- | --- | --- |
| 1 | `an/poc` → `main` | Ngọc | **Sạch** |
| 2 | `huong/zap` → `main` | Ngọc | **Xung đột ở `report/User_Guide.md`** (3 chỗ: bảng §5, §6 và đầu file), vì An đã merge trước |
| 3 | `ngoc/ai`, `ngoc/design` → `main` | Hương | **Sạch** với mọi nhánh kia |
| 4 | `ngoc/report` | Hương | Ngọc kéo `main` về `ngoc/report`, gỡ xung đột User_Guide, push, rồi mới merge |

**Ở bước 2,** GitHub sẽ báo "This branch has conflicts". Có 2 cách:
- Hương tự gỡ (kéo `main` về `huong/zap`).
- Ngọc gỡ ngay trên giao diện web của GitHub (nút **Resolve conflicts**): 3 chỗ, đều là gộp bảng, giữ dòng của cả hai người.

Nếu Ngọc muốn, mình chuẩn bị sẵn nội dung đã gộp cho 3 chỗ đó để Ngọc dán vào.

**Trước khi bấm Approve:** Theo nguyên tắc "đừng tin 100%", mình có thể kiểm chứng nhanh các khẳng định quan trọng trong 2 PR của An và Hương, trong khoảng 15–20 phút:
- CVE (An: CVE-2023-34362, CVE-2024-4439; Hương: CVE-2025-29927, CVE-2024-51479) có đúng nội dung và năm không.
- Paper và hạng hội nghị (An: Splendor, ISSTA 2023; Hương: BACScan CCS 2025, BolaRay CCS 2024, ICSE 2023).
- Số dòng code được trích, và script PoC/fix có chỉ nhắm vào localhost không.

Ngọc muốn mình kiểm 2 PR này trước, hay Ngọc tự review rồi merge luôn?

### Prompt 2.60 (17:24 23/10/2026)

```text
Đầu tiên là 


[zap] A01 access-control automation with ZAP: checkpoints, data-driven BOLA, custom rule and fix- #6
#6
Open
thhuon
wants to merge 9 commits into
main
from
huong/zap


của Hương đi.
```

**Claude:**

Mình review PR #6 của Hương. Trước hết, kiểm lại thứ tự: nếu merge Hương **trước** thì PR của An sẽ là PR phải gỡ xung đột. Sau đó mình xem tổng quan thay đổi.

**Claude:**

Mình đã review xong PR #6 của Hương. **Kết luận: Đủ điều kiện duyệt và merge.**

| Hạng mục | Kết quả kiểm chứng |
| --- | --- |
| Merge vào `main` | Sạch, không xung đột |
| Script `run_a01.sh` | Chỉ nhắm `localhost:3000`, tự che JWT trong log, tạo lại DB trước và sau khi chạy |
| Bản fix `fix_a01.patch` | Áp sạch vào mã EShop hiện tại (`git apply --check`) |
| Kết quả trước khi sửa | Khớp file output: 6 checkpoint lệch, BOLA data-driven 4/10 lệch, role thành `admin`, có cảnh báo High "Password field exposed" |
| Kết quả sau khi sửa | Khớp: 0 lệch, role giữ `user`, cảnh báo High biến mất |
| CVE (qua NVD API) | CVE-2025-29927 (21/03/2025) và CVE-2024-51479 (17/12/2024): Đúng nội dung, CWE-285 |
| Paper và hạng (CORE2023, tra trên portal) | BACScan, CCS 2025 (**A\***) ✓; mass assignment, ICSE 2023 (**A\***) ✓; BolaRay, CCS 2024 (**A\***) ✓, xác nhận qua trích dẫn có DOI 10.1145/3658644.3690227 |
| Số dòng code, quy tắc SEC-0x | Đúng hết: `server.js` các dòng 100–110, 167/179/191, 344–349, 118–129, 52/112–115; `App.jsx:36`; SEC-01…06 có trong README của EShop |

**Ghi chú nhỏ, không chặn merge:**
- Đầu User_Guide của Hương vẫn ghi "Draft 0.1 (skeleton), 2026-10-16". Lúc ghép với `ngoc/report` sẽ lấy bản của Ngọc nên không cần sửa.
- Tiêu đề mục A01 có hậu tố "(huong)". Chỉ là chuyện hình thức, để nguyên được.

**Bình luận gợi ý khi bấm Approve:**
```
Reviewed: run script targets localhost only and redacts JWTs; fix_a01.patch applies cleanly to eshop-sut 85af3ba; before/after numbers match the run outputs (6 checkpoint mismatches + 4/10 BOLA rows before, 0 after; password alert gone); CVEs checked on NVD; BACScan (CCS'25), BolaRay (CCS'24), mass assignment (ICSE'23) checked, all CORE2023 A*. Approved.
```

**Khi merge**, chọn **"Create a merge commit"** (không chọn Squash), để giữ nguyên 9 commit mang tên Hương trong lịch sử. Lịch sử này dùng để chấm phần đóng góp.

Merge xong, PR của An sẽ báo xung đột ở `report/User_Guide.md` (các bảng §5 và §6). Mình review PR của An tiếp theo, kèm phần gộp xung đột soạn sẵn.

### Prompt 2.61 (17:37 23/10/2026)

```text
Tiếp theo, giờ đến review PR của An:


[A05] Injection + A10 audit: SQLi/XSS PoC, custom Semgrep rules, AI-vs-real fixes- #8
#8
Open
Gaaus56
wants to merge 13 commits into
main
from
an/poc
```

**Claude:**

Mình kiểm tra `main` đã nhận PR của Hương chưa, rồi review PR #8 của An theo đúng các bước như với Hương.

**Claude:**

Paper [P5] của An cũng đúng: ICSE 2023 Technical Track, tác giả đầu là **Hao Zhang**. Bài này nói về C++, An áp dụng sang cách xử lý lỗi callback trong Node và đã ghi rõ điều đó trong bài, nên không sai.

**Kết quả review PR #8 của An: Đạt, duyệt được**
| Hạng mục | Kết quả kiểm chứng |
| --- | --- |
| Script PoC `poc_injection.py` | Chỉ dùng thư viện chuẩn, mặc định nhắm `localhost:3000`. Output: **5/5 checkpoint PASS** (boolean SQLi, lộ lỗi SQL, UNION lấy được tài khoản, stored XSS) |
| Custom rule Semgrep | Chưa chạy lại được vì Docker đang tắt. Thay vào đó mình **kiểm tĩnh cả 20 vị trí** trong output (15 lộ lỗi SQL, 1 SQLi, 4 XSS): đều có thật trong code và đúng loại |
| CVE (qua NVD API) | CVE-2023-34362 (MOVEit, SQLi, CWE-89) ✓; CVE-2024-4439 (WordPress Avatar, stored XSS, CVSS 7.2) ✓ |
| Paper và hạng | Splendor, ISSTA 2023 (tác giả đầu He Su, **CORE A**) ✓; Hao Zhang et al., ICSE 2023 (**A\***) ✓ |

**Ghi chú nhỏ, không chặn merge (để An sửa ở bản cuối):**
- CVE-2024-4439: NVD ghi **CWE-80**, An ghi CWE-79 (CWE-80 là một loại con của CWE-79).
- Docstring của PoC ghi "localhost only" nhưng `--url` vẫn nhận địa chỉ khác.

**Đã gỡ xung đột (chưa commit)**
Mình đã kéo `an/poc` về, merge `main` vào và gỡ 3 chỗ trong `User_Guide.md`. Cách gỡ là giữ đủ phần của cả An và Hương, chỉ bỏ dòng "TODO(Hương)" của An vì Hương đã viết phần đó. Ngọc đang ở nhánh `an/poc`, chạy:
```
git add report/User_Guide.md
git commit -m "[report] merge main into an/poc and resolve User_Guide conflicts"
git push
git checkout ngoc/report
```
Push xong, PR #8 hết xung đột. Ngọc **Approve** rồi merge bằng **"Create a merge commit"**.

**Bình luận gợi ý khi Approve:**
```
Reviewed: PoC targets localhost and passes 5/5 checkpoints; all 20 custom-rule findings point to real sinks in eshop-sut 85af3ba; CVEs checked on NVD; Splendor (ISSTA'23, CORE A) and the ICSE'23 paper verified. Minor for the final version: NVD lists CWE-80 for CVE-2024-4439, and --url is not limited to localhost. Merged main into the branch to resolve the User_Guide conflicts (kept both An's and Hương's rows). Approved.
```

Tiếp theo, khi PR của An vào `main`, đến lượt nhánh `ngoc/report`: kéo `main` về, gỡ xung đột với phần của An và Hương, rồi nhờ Hương duyệt.

### Prompt 2.62 (17:56 23/10/2026)

```text
Tiếp theo tới PR
[ai] AI triage for T09- #5
#5
Loading merge status
Open
angquoc
wants to merge 11 commits into
main
from
ngoc/ai
```

**Claude:**

Mình kiểm tra `main` hiện tại và xem PR #5 (`ngoc/ai`) có merge sạch không.

**Claude:**

PR #8 của An đã vào `main` (`f18941a`). **PR #5 (`ngoc/ai`) merge vào `main` sạch, không xung đột** (11 commit).

PR này là của Ngọc nên Hương sẽ duyệt. Trước khi gửi Hương, mình rà lại nội dung và thấy **một chỗ đã lỗi thời**: Prompt template trên `ngoc/ai` vẫn ghi Prompt D **"Not run yet"**, trong khi Prompt D đã chạy ở nhánh `ngoc/design` (kết quả: `scripts/ai_triage/promptD_fr09_claude_output.md`). Khi cả hai nhánh vào `main`, bản nộp sẽ tự mâu thuẫn ở chỗ này.

Chỗ cần sửa trong `scripts/ai_prompt_template.md`:
- Dòng Status: "Prompts B, C, D not run yet" → "Prompts B, C not run yet; Prompt D run once on FR-09".
- §5 (Prompt D): "Status: Not run yet" → ghi kết quả (tìm ra #39–#42 trong khoảng 40 giây) và trỏ tới file kết quả.
- §6 Evidence log: thêm dòng số 7 cho lượt chạy Prompt D.

**Ngọc chọn:**
- **(a) Sửa ngay trên `ngoc/ai` trước khi Hương duyệt** (mình đề xuất, khoảng 2 phút): Ngọc chạy `git checkout ngoc/ai`, mình sửa, Ngọc commit và push. Commit mới tự xuất hiện trong PR #5.
- **(b) Để Hương duyệt và merge PR #5 như hiện tại**, rồi sửa template sau trên `ngoc/report` lúc ghép.

**Tóm tắt gửi Hương khi nhờ duyệt PR #5:**
```
PR #5 (ngoc/ai): AI triage for T09. Main files: scripts/ai_prompt_template.md (prompts A–D), scripts/ai_triage/ (Semgrep input builder, 6 triage runs: Claude, Claude + Trail of Bits skill, ChatGPT Plus/Free, Gemini Plus/Pro), reference_labels.md (NIST SP 500-297 categories, reviewed 13/13), comparison_6_runs.md, timing_signal_bench.js. Merges cleanly into main. Please check that the numbers in comparison_6_runs.md match the raw outputs in the same folder.
```

### Prompt 2.63 (17:58 23/10/2026)

```text
Nhưng tí nữa đến ngoc/report sẽ có mà, nếu có thì đợi đến ngoc/report đi. An đã approve. Tôi merge nhé. Bạn kiểm tra nhánh 


[audit] A06, A09 and SSRF security audit with PoC and AI review- #7
#7
Loading merge status
Open
angquoc
wants to merge 9 commits into
main
from
ngoc/design
```

**Claude:**

Đồng ý, để phần sửa template sang `ngoc/report`. Mình ghi việc này vào checklist để khỏi quên. Giờ kiểm PR #7 (`ngoc/design`).

**Claude:**

Checklist đã cập nhật: PR #6 và #8 đã merge; PR #5 do An duyệt, Ngọc đang merge; PR #7 chờ duyệt. Việc sửa template (Prompt D đã chạy) đã ghi vào bước `ngoc/report`.

**Thứ tự còn lại:**
1. **Merge PR #5** (`ngoc/ai`): An đã duyệt.
2. **PR #7** (`ngoc/design`): Nhờ An hoặc Hương duyệt rồi merge. Tóm tắt gửi người duyệt:
   ```
   PR #7 (ngoc/design): A06, A09 and SSRF audit (docs/audit/, EN + VI) using the 7-step frame. CVEs checked via the NVD API; paper ranks from the ICORE portal (CORE2023). A06 PoC run on local EShop for #38–#41 (screenshots in admin/weekly/W05/23120061/). Prompt D result in scripts/ai_triage/. Adds 7 new files only; merges cleanly into main.
   ```
3. **`ngoc/report`**: Sau khi 2 PR trên vào `main`, mình kéo `main` về nhánh này, gỡ xung đột User_Guide với phần của An và Hương, sửa template. Sau đó Ngọc mở PR nhờ Hương duyệt.

Merge xong PR #5 và #7 thì Ngọc báo mình để làm bước 3.

### Prompt 2.64 (18:08 23/10/2026)

```text
Chết rồi, tôi quên review để merge cái 


[ai] AI triage for T09- #5
#5
Open
angquoc
wants to merge 11 commits into
main
from
ngoc/ai
```

**Claude:**

Mình kiểm tra trạng thái `main` để biết PR nào đã vào rồi.

**Claude:**

Không sao cả. PR #7 (`ngoc/design`) đã vào `main` trước (`af7ff2b`), còn **PR #5 (`ngoc/ai`) vẫn merge sạch** vào `main` hiện tại, mình vừa kiểm lại.

Merge #7 trước #5 chỉ gây một chỗ hở **tạm thời**: Trên `main`, file kết quả Prompt D đang trỏ tới `scripts/ai_prompt_template.md` §5, mà template chưa có trên `main`. Merge xong #5 là đủ. Thứ tự merge không làm mất hay hỏng gì.

An đã duyệt PR #5 từ trước, nên Ngọc chỉ cần **merge** (chọn "Create a merge commit"). Nếu GitHub yêu cầu duyệt lại thì nhờ An bấm Approve một lần nữa.

Merge xong, Ngọc báo mình để làm bước tiếp theo: kéo `main` về `ngoc/report` và gỡ xung đột User_Guide.

### Prompt 2.65 (18:09 23/10/2026)

```text
Đã merge xong hết. Kéo về để làm tiếp đi.
Tiện thể Hương có đẩy demo video lên nên chúng ta sẽ phải cập nhật checklist và thực hiện để kịp cho Hương ghép video.
```

**Claude:**

Mình kéo dữ liệu mới về, xem Hương đã đẩy gì cho phần video, rồi merge `main` vào `ngoc/report`.

**Claude:**

Mình sinh 2 file prompt điền sẵn bằng script. Phần chữ của prompt lấy **nguyên văn** từ template, để clip cho thấy đúng là template được tái sử dụng.

**Claude:**

Hai file prompt điền sẵn đã xong:
- [scripts/ai_triage/promptC_sqli_filled.txt](scripts/ai_triage/promptC_sqli_filled.txt): Prompt C (bản sửa) cho lỗi SQLi ở `server.js:144`.
- [scripts/ai_triage/promptA_zap_filled.txt](scripts/ai_triage/promptA_zap_filled.txt): Prompt A cho 4 cảnh báo ZAP thật trong report của Hương. Đây là phần cho thấy **cùng một template dùng được cho cả SAST lẫn DAST**.

**Ngọc quay 5 clip (hạn 19:00)**
Theo chuẩn của Hương: OBS 1920×1080, tắt mic, **theme sáng, chữ ≥ 20**, thao tác chậm, dừng khoảng 2 giây ở kết quả. Khi dùng claude.ai, **thu gọn thanh lịch sử chat** để không lộ các cuộc chat khác.

| Clip | Thao tác | Khung hình phải có |
| --- | --- | --- |
| `ngoc_n01_template` | Mở [scripts/ai_prompt_template.md](scripts/ai_prompt_template.md), cuộn qua Prompt A → D | Tên 4 prompt và dòng "Tóm tắt (VI)" |
| `ngoc_n02_triage` | (1) Terminal: `python scripts/ai_triage/build_semgrep_input.py admin/weekly/W05/23120061/semgrep_*.json --out scripts/ai_triage/semgrep_13_findings_input.md`. File sinh lại giống hệt từng byte nên không sao. (2) claude.ai, chat mới, dán toàn bộ `scripts/ai_triage/promptA_sent_verbatim.txt` | Dòng "13 findings from 13 files"; bảng nhãn REAL / FP / NEED MORE INFO |
| `ngoc_n03_compare` | Mở preview [comparison_6_runs.md](scripts/ai_triage/comparison_6_runs.md) | Bảng ma trận nhãn; dòng đồng thuận 11/11, 10/11; dòng F3 có 4 ô NMI |
| `ngoc_n04_ai_fix` | claude.ai, chat mới, dán `promptC_sqli_filled.txt`; rồi chia đôi màn hình với `scripts/poc_fix_comparison.md` mục 3.1 (bản sửa thật của An) | Diff AI đề xuất đặt cạnh bản sửa thật |
| `ngoc_n05_zap_input` | claude.ai, chat mới, dán `promptA_zap_filled.txt` | Claude gán nhãn cho 4 cảnh báo ZAP |

Với n02, n04, n05: Ngọc **copy câu trả lời của Claude** (nút Copy) gửi lại mình kèm tên model hiển thị. Đó là bằng chứng chạy thật. Mình lưu vào `scripts/ai_triage/` và dùng nó để viết phần **so sánh fix AI với fix thật** trong User_Guide; phần này hiện còn ghi "chưa làm".

**Ý lý thuyết gửi Hương (copy nguyên khối)**
```
OPENING (scene t00)
- Security testing is non-functional testing that uncovers vulnerabilities, threats and risks. Goal: find the bug before an attacker does.
- Six principles (lecture S11.1), each broken in EShop: Confidentiality (any order readable without login), Integrity (checkout trusts the client's total), Authentication (hardcoded JWT key), Authorization (admin routes never check the role), Availability (two wrong passwords lock any account), Non-repudiation (no security logging).
- SAST reads source code at rest (Semgrep). DAST attacks the running app (ZAP). IAST combines both; SCA checks dependencies. AI helps triage and suggests fixes, but every claim is checked by a real run.

AI TRIAGE (scene t30)
- One prompt template, reused for SAST output (Semgrep JSON) and DAST output (ZAP JSON): each finding gets REAL / FALSE POSITIVE / NEED MORE INFO with a reason that quotes the code.
- Before scoring the AI, we built reference labels with the NIST SP 500-297 warning categories and had a team member review all 13.
- Six setups (Claude, Claude + Trail of Bits skill, ChatGPT Plus/Free, Gemini Plus/Pro): no opposite conclusion on the 11 clear findings. Where they differed: "need more info" from missing code, overconfident wording, and wrong OWASP/CWE codes.
- Business logic: given the coupon requirement, Claude found 4 coupon rule violations in about 40 seconds that Semgrep and the ZAP baseline missed; we confirmed them with real requests.
```

**Phần mình làm song song:** Gỡ 4 chỗ xung đột trong User_Guide (merge `main` vào `ngoc/report`) và sửa template (Prompt D đã chạy). Ngọc **đừng commit** cho tới khi mình báo gỡ xong, vì merge đang dở.

### Prompt 2.66 (18:19 23/10/2026)

```text
Đầu tiên hãy cập nhật checklist. Phần kịch bản demo của riêng tôi hãy ghi vào 1 file để trong draft (ghi rõ cần chuẩn bị gì, quay như nào, lệnh ra sao). Phần lý thuyết có thể tạo 1 file để trong demo cho Hương đỡ phải copy paste được không? Còn video quay xong có thể để trong link drive gắn vào file md để cho Hương lấy luôn, đỡ phải gửi riêng được chứ?
```

**Claude:**

Mình làm 3 việc theo thứ tự: cập nhật checklist, viết kịch bản quay riêng của Ngọc vào `draft/`, và tạo file lý thuyết kèm chỗ dán link Drive trong `demo/` cho Hương.

Đặt link Drive vào file md là cách hợp lý: Video không nên commit vào git vì quá nặng, còn link thì Hương lấy được ngay. Chỉ lưu ý repo đang công khai trên GitHub, nên link Drive để chế độ **"Anyone with the link: Viewer"** thì ai đọc repo cũng mở được clip. Clip chỉ quay EShop chạy cục bộ và claude.ai đã thu gọn lịch sử, nên không có gì nhạy cảm, nhưng Ngọc nhớ kiểm tra trước khi đăng.

**Claude:**

Mình đã làm xong 3 việc:

**1. Checklist** ([draft/Checklist_Ngoc.md](draft/Checklist_Ngoc.md)): Sắp lại lịch tối nay theo các mốc video của Hương.

| Giờ | Việc |
| --- | --- |
| **18:15–19:00** | **Quay 5 clip AI** (Hương cần lúc 19:00) |
| 19:00–20:30 | Slide (dời từ 18:15) |
| 20:30–21:00 | Duyệt lời thuyết minh đoạn của mình (Hương gửi 20:30) |
| 21:00–22:00 | Commit merge `ngoc/report`, mở PR nhờ Hương duyệt, xuất PDF User_Guide |
| 22:00–23:15 | Tổng hợp gói nộp (không lùi) |
| 23:00 | Gắn link YouTube vào slide và `demo/Demo_Videos.md` |

**2. Kịch bản quay riêng của Ngọc** ([draft/Kich_ban_quay_Ngoc.md](draft/Kich_ban_quay_Ngoc.md)):
- Phần chuẩn bị 1 lần (OBS, theme sáng, chữ ≥ 20, thu gọn lịch sử chat, các file cần mở sẵn).
- 5 clip, mỗi clip có mục đích, các bước thao tác, lệnh cần chạy và "khung hình phải có".
- Phần sau khi quay: đổi tên file, upload Drive, dán link, lưu câu trả lời của Claude.

**3. File cho Hương** ([demo/Ngoc_ly_thuyet_va_clip.md](demo/Ngoc_ly_thuyet_va_clip.md)):
- **Ý lý thuyết** cho cảnh mở đầu (t00) và cảnh AI triage (t30), viết sẵn tiếng Anh kèm nguồn để Hương kiểm.
- **Bảng 5 clip**, có chỗ dán **link thư mục Google Drive** và cột mô tả. Ngọc chỉ cần điền 2 chỗ này sau khi quay.
- Mình đã sửa câu Availability thành "**according to the code**", vì đó là suy ra từ code, chưa chạy thật.

Hai file prompt điền sẵn cho clip n04 và n05 đã có trong `scripts/ai_triage/`.

**Ngọc bắt đầu quay được ngay.** Trong lúc đó, mình gỡ 4 chỗ xung đột của User_Guide trên `ngoc/report`. Ngọc **đừng commit** cho tới khi mình báo xong, vì merge đang dở. Khi gỡ xong, mình đưa lệnh commit cho cả merge lẫn file demo, để Hương lấy được link.

### Prompt 2.67 (18:28 23/10/2026)

```text
Bạn gỡ xong chưa? Tiện thể có thể để cái eshop và ignore được không chứ sao tôi thấy phải charge tới 1k+ vậy, tôi khó kiểm soát được.
```

**Claude:**

Chưa, mình làm ngay đây. Trước hết là con số **1k+**: Mình kiểm tra nó đến từ đâu.

**Claude:**

Cả 4 link đều mở được (HTTP 200). Mình dọn các chỗ còn lại bằng một script, để chỉ đụng đúng những dòng cần sửa.

**Claude:**

Đã xong. Mình kiểm tra lại toàn bộ lần cuối trước khi đưa lệnh commit.

**Claude:**

Gỡ xong rồi. Cả 2 việc đều đã xử lý:

**1. Con số "1k+" thay đổi:** Không phải từ repo DA, mà từ repo riêng `eshop-sut` (bản clone EShop có `.git` riêng), gồm 1.795 file:
- Thư mục `node_modules/` mình cài lúc chạy PoC.
- File `database.sqlite` bị server ghi khi chạy.

Mình đã cho git của `eshop-sut` **bỏ qua 2 thứ này ngay trên máy**, mã nguồn EShop không bị sửa gì. Giờ `eshop-sut` còn **0 thay đổi**. Muốn bỏ qua lại thì dùng lệnh: `git -C eshop-sut update-index --no-skip-worktree backend/database.sqlite`.

**2. User_Guide đã gộp phần của cả 3 người (Draft 0.3):**
- **4 chỗ xung đột:** Đầu file lấy bản của Ngọc. §4.5.1 và §4.5.2 lấy nguyên phần An và Hương viết. §5 Failure Modes gộp 9 dòng (2 dòng của An giữ số 1–2, vì mục A05 của An trỏ tới "rows 1–2"). §6 gộp 9 dòng.
- **Dọn hết 7 TODO:**
  - §4.1 bỏ dòng TODO.
  - §7 thêm 3 tài liệu Semgrep/ZAP (đã kiểm link mở được).
  - Bảng paper và CVE có **đủ của cả nhóm**: 9 paper, 7 CVE. Ngày công bố và CWE lấy theo NVD.
  - Phụ lục B ghi tên người viết từng mục.
- **Prompt template (Draft 0.4):** Ghi Prompt D đã chạy (thêm dòng số 7 vào nhật ký), bảng so sánh fix trỏ tới file của An.

**Lệnh commit** (Ngọc đang ở `ngoc/report`, giữa lúc merge):
```
git add report/User_Guide.md
git commit -m "[report] merge main into ngoc/report and integrate all members' User_Guide sections"
git add scripts/ai_prompt_template.md
git commit -m "[ai] mark Prompt D as run and link the AI-fix comparison in the template"
git add scripts/ai_triage/promptC_sqli_filled.txt scripts/ai_triage/promptA_zap_filled.txt
git commit -m "[ai] add filled Prompt C and ZAP Prompt A for the demo clips"
git add demo/Ngoc_ly_thuyet_va_clip.md
git commit -m "[demo] add Ngoc's narration points and clip list for the video"
git push
```

Push xong, Ngọc gửi Hương link file lý thuyết này (Hương đọc được ngay trên GitHub, không cần đợi merge):
`https://github.com/angquoc/eshop-security-t09-group05/blob/ngoc/report/demo/Ngoc_ly_thuyet_va_clip.md`

**Chưa mở PR `ngoc/report`**, vì nhánh này còn nhận clip, phần fix AI (từ n04) và slide. Bây giờ là **18:40**, Ngọc tranh thủ quay 5 clip theo [draft/Kich_ban_quay_Ngoc.md](draft/Kich_ban_quay_Ngoc.md).

### Prompt 2.68 (18:52 23/10/2026)

```text
Sao trong đó còn có những file của An hay gì vậy? Lại commit lại à? Có cách nào khác không?
```

**Claude:**

Các file đó **không phải commit lại** của An hay Hương. Chúng hiện ra vì lệnh merge đang kéo những gì `main` mới có (phần của An và Hương đã merge vào `main`) sang nhánh `ngoc/report`. Git đưa chúng vào vùng "staged" để tạo **một commit merge** có 2 nhánh cha.

**Điều gì xảy ra nếu commit merge như lệnh mình đưa:**
- Lịch sử commit của An và Hương **vẫn giữ nguyên tên tác giả**. Commit merge chỉ nối hai nhánh lại, không đổi tác giả của commit nào.
- Khi sinh git log để nộp, mình dùng `git log --no-merges` nên commit merge **không bị tính** vào số commit của Ngọc.
- Trên GitHub, trang của commit merge sẽ liệt kê các file đó dưới tên Ngọc. Đây là cách hiển thị bình thường, giống hệt lúc Ngọc bấm merge PR của An và Hương.

**Có cách khác, sạch hơn: Rebase thay vì merge.** Thay vì tạo commit merge, git **đặt lại 3 commit của Ngọc lên đầu `main`**. Khi đó nhánh `ngoc/report` chỉ chứa commit của Ngọc, không có file nào của An hay Hương xuất hiện dưới tên Ngọc.
- Cách làm: Mình hủy merge đang dở (đã lưu sẵn bản User_Guide đã gỡ xung đột), chạy `git rebase origin/main`, dùng lại bản đã gỡ khi git dừng ở xung đột, rồi tiếp tục.
- Cái giá: Phải **push đè** (`git push --force-with-lease`), vì lịch sử nhánh `ngoc/report` bị viết lại. Việc này an toàn trong trường hợp này: Chưa có PR nào mở từ nhánh đó, và chỉ Ngọc làm trên nó.

| | Merge (đang làm) | Rebase |
| --- | --- | --- |
| File của An/Hương hiện dưới tên Ngọc | Có, trong commit merge | Không |
| Lịch sử | Có thêm 1 commit merge | Thẳng hàng, chỉ commit của Ngọc |
| Push | Push thường | Push đè (an toàn vì chưa mở PR) |
| Thời gian thêm | 0 | ~3 phút |

Ngọc muốn lịch sử sạch thì mình làm **rebase**. Ngọc chọn cách nào?

### Prompt 2.69 (18:57 23/10/2026)

```text
Tôi chỉ muốn biết điều đó có ảnh hưởng gì lúc git log hay thay đổi hash ảnh hưởng chỗ nào đã có không thôi.
```

**Claude:**

Mình kiểm tra cụ thể: Các hash có thể bị đổi đang được nhắc ở đâu trong repo.

**Claude:**

Cả hai cách đều **không làm hỏng chỗ nào đã có**. Khác biệt cụ thể:

**Nếu giữ merge (cách đang làm):**
- **Không hash nào đổi.** Mọi commit cũ của cả 3 người giữ nguyên.
- `git log` có thêm **1 commit merge** mang tên Ngọc. Khi sinh git log để nộp, mình dùng `--no-merges` nên nó **không được tính** vào số commit của ai. Số commit của An và Hương không thay đổi.

**Nếu rebase:**
- **Đổi hash của đúng 3 commit** trên `ngoc/report`: `ff197e4`, `b46cc59` (Activity) và `1c9aaf5` (User_Guide). Commit của An, Hương và mọi commit đã có trên `main` **không bị ảnh hưởng**.
- 3 hash đó hiện **chỉ được nhắc trong `draft/Checklist_Ngoc.md`** (file cục bộ, không nộp). Mình vừa tìm khắp `main`, không file nào trong repo trỏ tới chúng. Chưa có PR nào mở từ nhánh này. Git log cho Lần 2 chưa sinh, lúc sinh sẽ dùng hash mới.
- Tên tác giả và ngày viết (author date) của 3 commit được giữ nguyên. Chỉ ngày "committer" đổi sang lúc rebase.

**Tóm lại:** Merge không đổi gì nhưng thêm 1 commit merge (không bị tính khi log `--no-merges`). Rebase đổi 3 hash nhưng không chỗ nào đang dùng chúng, trừ checklist cá nhân, và nếu rebase thì mình sẽ cập nhật checklist. Mình đề xuất **giữ merge**: ít thao tác hơn, không cần push đè, và lệnh commit ở tin trước vẫn dùng được nguyên.

### Prompt 2.70 (18:59 23/10/2026)

```text
Mình không thể cắt nhánh mới từ main được sao? Với tôi muốn demo có 1 nhánh riêng để mỗi PR phản ánh đúng 1 việc. Report riêng cho các phần của mình, còn demo là cho Hương.
```

**Claude:**

Được. Nên tách đúng như Ngọc nói. Chỉ có một điểm cần phân biệt:

**Phần demo: Cắt nhánh mới từ `main` được ngay.** Đây là việc mới, chưa có commit nào, nên nhánh `ngoc/demo` sẽ chỉ chứa phần demo:
- `demo/Ngoc_ly_thuyet_va_clip.md` (lý thuyết + link clip cho Hương).
- 2 file prompt điền sẵn dùng để quay clip (`promptC_sqli_filled.txt`, `promptA_zap_filled.txt`).
- Sau này thêm câu trả lời của Claude trong các clip n02, n04, n05.

PR của nhánh này chỉ là "phần demo của Ngọc", và Hương duyệt đúng phần Hương cần.

**Phần report: Cắt mới thì vẫn phải gỡ xung đột.** Nhánh `ngoc/report` đã có 3 commit chưa vào `main` (Activity + User_Guide). Muốn đưa chúng lên một nhánh mới cắt từ `main`, git vẫn phải đặt lại 3 commit đó lên trên phần của An và Hương, và vẫn gặp đúng 4 chỗ xung đột User_Guide (thực chất là rebase). Vì vậy giữ `ngoc/report` và **commit merge mình đã gỡ sẵn** là ít việc nhất. PR của nhánh này là "báo cáo và Activity của Ngọc", vẫn đúng một việc.

Mình đã kiểm tra: 3 file của phần demo hiện là file **chưa được git theo dõi**, nên chúng không lẫn vào commit merge của `ngoc/report` và đi theo khi đổi nhánh.

**Lệnh** (Ngọc đang ở `ngoc/report`, giữa lúc merge):
```
git add report/User_Guide.md
git commit -m "[report] merge main into ngoc/report and integrate all members' User_Guide sections"
git add scripts/ai_prompt_template.md
git commit -m "[ai] mark Prompt D as run and link the AI-fix comparison in the template"
git push

git checkout -b ngoc/demo origin/main
git add demo/Ngoc_ly_thuyet_va_clip.md
git commit -m "[demo] add Ngoc's narration points and clip list for the video"
git add scripts/ai_triage/promptC_sqli_filled.txt scripts/ai_triage/promptA_zap_filled.txt
git commit -m "[demo] add filled prompts used in Ngoc's demo clips"
git push -u origin ngoc/demo
```

Link file lý thuyết gửi Hương đổi sang nhánh mới:
`https://github.com/angquoc/eshop-security-t09-group05/blob/ngoc/demo/demo/Ngoc_ly_thuyet_va_clip.md`

PR `ngoc/demo` mở sau khi Ngọc dán link Drive và mô tả clip vào file đó. PR `ngoc/report` mở sau khi xong slide.

### Prompt 2.71 (19:01 23/10/2026)

```text
Nếu vậy khi tạo PR thì sẽ thấy các file đó của Hương và An à, như vậy thì duyệt PR sẽ khá mệt mà, đúng không?
```

**Claude:**

Không. Mình chạy thử để chứng minh, không chỉ nói lý thuyết.

GitHub hiển thị PR theo kiểu so sánh **từ điểm chung gần nhất của nhánh với `main`**. Sau khi commit merge, điểm chung đó chính là đầu `main` hiện tại, vốn đã chứa phần của An và Hương. Vì vậy tab "Files changed" chỉ còn **phần khác biệt của Ngọc**. Mình mô phỏng đúng thứ reviewer sẽ thấy:

**Claude:**

Kết quả mô phỏng: **PR `ngoc/report` chỉ hiện 4 file, toàn là phần của Ngọc**:

| File | Nội dung |
| --- | --- |
| `activity/Activity_Worksheet.md`, `Activity_Answer_Key.md`, `README.md` | Activity của Ngọc |
| `report/User_Guide.md` | Các mục Ngọc viết, cộng phần dọn khi ghép (TODO, bảng §5–§7, Phụ lục B). Dòng này đang hiện "Unmerged" chỉ vì chưa `git add`; sau khi commit nó hiện diff bình thường |

**47 file của An và Hương không xuất hiện**, vì chúng đã có trên `main`. GitHub so PR với điểm chung gần nhất (lúc này là `main` mới), nên phần đã có trên `main` không tính là thay đổi của PR.

Chỉ có một khác biệt nhỏ: Tab **Commits** của PR sẽ có thêm một dòng "merge main into ngoc/report". Hương bỏ qua dòng đó, chỉ cần xem tab **Files changed**.

PR `ngoc/demo` cắt thẳng từ `main` nên còn gọn hơn: chỉ 3 file của phần demo.

Lệnh ở tin trước dùng được nguyên.

### Prompt 2.72 (19:02 23/10/2026)

```text
Nếu vậy thì tôi an tâm, commit report -> demo -> commit demo -> mở PR -> quay về report làm tiếp commit rồi mới PR. Trình tự như vậy đúng không
```

**Claude:**

Gần đúng, chỉ cần dời một bước: **PR `ngoc/demo` chưa nên mở ngay**. Nhánh demo còn nhận thêm link Drive, mô tả clip và câu trả lời của Claude sau khi quay. Theo nguyên tắc Ngọc đặt (mở PR khi nhánh xong hẳn), PR mở sau các bước đó. Hương **vẫn đọc được file ngay** qua link trên nhánh, không cần PR.

Trình tự đầy đủ:

| # | Việc | Nhánh |
| --- | --- | --- |
| 1 | Commit merge + sửa template, `git push` | `ngoc/report` |
| 2 | `git checkout -b ngoc/demo origin/main`, commit file demo + 2 prompt điền sẵn, `git push -u origin ngoc/demo` | `ngoc/demo` |
| 3 | Gửi Hương link file lý thuyết (trên nhánh `ngoc/demo`) | |
| 4 | **Quay 5 clip** → upload Drive → dán link + mô tả vào file demo; lưu câu trả lời Claude của n02/n04/n05 → commit, push | `ngoc/demo` |
| 5 | **Mở PR `ngoc/demo` → `main`**, nhờ Hương duyệt | |
| 6 | `git checkout ngoc/report`, làm slide (+ phần fix AI vs fix thật từ clip n04) → commit, push | `ngoc/report` |
| 7 | **Mở PR `ngoc/report` → `main`** (chậm nhất ~21:00), nhờ Hương duyệt | |

Lưu ý khi đổi nhánh: Ở bước 2, sau `checkout`, các file Activity và phần User_Guide của Ngọc sẽ **tạm biến khỏi thư mục**, vì chúng chỉ nằm trên `ngoc/report`. Đây là chuyện bình thường, chúng trở lại khi `checkout ngoc/report` ở bước 6.

Bây giờ là khoảng **18:50**. Nếu làm bước 1–3 ngay thì Hương có lý thuyết đúng mốc 19:00. Riêng 5 clip sẽ trễ mốc một chút, Ngọc báo trước với Hương.

### Prompt 2.73 (19:39 23/10/2026)

```text
font editor + terminal ≥ 20 (Ctrl+, → editor.fontSize, terminal.integrated.fontSize) -> Khi nhấn ctrl + thì tự phóng size chứ cũng không rõ là bao nhiêu.
Trình duyệt (claude.ai) -> Tôi có thể xài claude sẵn trong VS code extension như bây giờ không?
```

**Claude:**

**1. Cỡ chữ:** `Ctrl` `+` (hoặc `Ctrl` `=`) trong VS Code **phóng to cả cửa sổ**, không đổi cỡ chữ theo số cụ thể. Mỗi lần bấm phóng khoảng 20%: Chữ mặc định 14 px, bấm 2 lần thì tương đương khoảng 20 px. Như vậy là đủ cho tiêu chí "chữ to". Nếu muốn đặt đúng số thì vào `Ctrl` `,` → gõ **font size** vào ô tìm kiếm → sửa ô **Editor: Font Size** thành 20; gõ tiếp **terminal font size** → sửa ô **Terminal › Integrated: Font Size** thành 20. Ngọc dùng cách nào cũng được.

**2. Dùng Claude Code trong VS Code thay cho claude.ai: Được, và còn hợp hơn.** Các lượt chạy trong báo cáo đều dùng Claude Code, nên clip sẽ khớp với cách nhóm thật sự làm. Có 3 lưu ý:
- **Mở phiên mới** (nút tạo cuộc trò chuyện mới trong khung Claude Code) trước mỗi clip. **Đừng quay trong phiên này**, vì phiên này chứa toàn bộ lịch sử làm việc của chúng ta.
- **Claude Code đọc được file trong repo**, kể cả bảng nhãn tham chiếu (đáp án). Prompt A trong `promptA_sent_verbatim.txt` đã có sẵn câu cấm dùng tool ở đầu. Với n04 và n05, Ngọc **thêm dòng sau lên đầu** prompt trước khi gửi:
  ```
  IMPORTANT: Do NOT use any tools (no file reads, no searches, no shell). Answer ONLY from the text in this message.
  ```
  Nếu Claude vẫn hỏi xin quyền đọc file thì bấm **từ chối**.
- Ghi lại **tên model** đang hiển thị trong khung Claude Code để điền vào phần bằng chứng.

Mình cập nhật kịch bản quay của Ngọc theo 2 điểm này.

**Claude:**

File lý thuyết cho Hương cũng có một dòng ghi "claude.ai", mình sửa cho khớp.

**Claude:**

Đã cập nhật kịch bản quay [draft/Kich_ban_quay_Ngoc.md](draft/Kich_ban_quay_Ngoc.md):
- **Cỡ chữ:** Bấm `Ctrl` `+` 2 lần là đủ (khoảng 20 px), hoặc đặt đúng số 20 trong Settings.
- **AI để quay:** Đổi hết sang **Claude Code trong VS Code**.
  - Mỗi clip mở **một phiên mới**, không quay trong phiên này.
  - Với n04 và n05, thêm dòng cấm dùng tool lên đầu prompt; nếu Claude xin quyền đọc file thì từ chối.
  - Ghi lại tên model đang hiển thị.
  - Clip n04 đặt khung Claude Code cạnh tab Preview chứa bản sửa thật của An.

File [demo/Ngoc_ly_thuyet_va_clip.md](demo/Ngoc_ly_thuyet_va_clip.md) cũng đã sửa dòng khai báo thành "Claude Code chạy trong VS Code, mỗi clip một phiên mới".

Hai file này đều chưa commit. File demo sẽ đi vào commit ở bước 2 của trình tự (nhánh `ngoc/demo`), còn file kịch bản nằm trong `draft/` nên không commit. Lệnh ở các tin trước dùng được nguyên.

### Prompt 2.74 (19:41 23/10/2026)

```text
Kiểm tra cỡ chữ đã được 20 px chưa?
```

**Claude:**

Mình đọc file cài đặt của VS Code để kiểm tra.

**Claude:**

Mình đã đặt chữ terminal là 20. Giờ cả **editor và terminal đều 20 px**, VS Code tự áp dụng ngay, không cần khởi động lại. Bản sao file cài đặt cũ lưu ở `C:\Users\Lenovo\AppData\Local\Temp\claude\d--Dang-Test-DA\3be21d17-e504-4c48-9367-9f5c1f30eba5\scratchpad\vscode_settings_backup.json`, phòng khi Ngọc muốn quay lại như trước.

**Còn khung Claude Code thì không theo 2 cài đặt này**, nó dùng cỡ chữ giao diện chung của VS Code. Khi quay clip có khung Claude Code (n02, n04, n05), Ngọc bấm `Ctrl` `+` 1–2 lần để phóng cả cửa sổ, rồi `Ctrl` `0` để trả về mức cũ sau khi quay. Trước khi quay, nhìn thử khung Claude Code: Chữ trong bảng kết quả đọc rõ ở độ phân giải 1080p là đạt.

### Prompt 2.75 (20:25 23/10/2026)

```text
Quay về setting ban đầu cho tôi nhé. Tôi đã quay xong theo đúng kịch bản draft bạn đưa tôi, đã gắn link. Bạn fill các thông tin còn cần trong demo rồi đưa tôi commit message để tôi mở PR (title + description)
```

**Claude:**

Mình làm theo thứ tự: trả cài đặt VS Code về như cũ, kiểm tra trạng thái nhánh, rồi xem Ngọc đã dán gì vào file demo và đã lưu câu trả lời của Claude chưa.

**Claude:**

Mình cập nhật checklist rồi đưa lệnh commit và nội dung PR.

**Claude:**

Đã điền và lưu xong. Lưu ý giờ giấc: Bây giờ là **20:29**. Hương sắp gửi lời thuyết minh (mốc 20:30), và slide của Ngọc chưa làm.

**Đã làm:**
- **Cài đặt VS Code** đã trở về bản gốc.
- **[demo/Ngoc_ly_thuyet_va_clip.md](demo/Ngoc_ly_thuyet_va_clip.md):** Điền mô tả cho cả 5 clip, có số liệu cụ thể. Clip n04 ghi rõ "có đọc ngữ cảnh repo, model Opus 4.8". Không còn TODO.
- **3 file bằng chứng** trong `scripts/ai_triage/`, mỗi file có câu trả lời nguyên văn của Claude kèm phần đối chiếu:

| File | Kết quả kiểm |
| --- | --- |
| `demo_n02_promptA_claude_output.md` | Khớp nhãn tham chiếu **11/11**. Chỉ 1 cặp OWASP/CWE sai (lượt Claude đầu sai 3 cặp, nên cùng model mà mỗi lần chạy khác nhau) |
| `demo_n04_promptC_sqli_output.md` | Bản sửa AI cùng hướng với bản sửa thật của An, nhưng **không ghi log phía server**. Ghi rõ **lượt này không chạy độc lập** (Claude đọc repo) và dùng model Opus 4.8 |
| `demo_n05_promptA_zap_output.md` | Template dùng được cho output ZAP. Nhãn hợp lý, **2/4 cặp OWASP/CWE sai** (mình đã đối chiếu danh sách chính thức) |

**Lệnh commit** (Ngọc đang ở `ngoc/demo`):
```
git add demo/Ngoc_ly_thuyet_va_clip.md
git commit -m "[demo] add Drive link and descriptions for Ngoc's five clips"
git add scripts/ai_triage/demo_n02_promptA_claude_output.md scripts/ai_triage/demo_n04_promptC_sqli_output.md scripts/ai_triage/demo_n05_promptA_zap_output.md
git commit -m "[demo] save Claude answers from clips n02, n04 and n05 with checks"
git push
```

**PR `ngoc/demo` → `main`:**

Title:
```
[demo] Ngoc's AI part of the demo video: narration points, clips and evidence
```

Description:
```
AI segment of the demo video (clips n01–n05 in demo/Kich_ban_quay_video.md §4.3).

- demo/Ngoc_ly_thuyet_va_clip.md: narration points for scenes t00 (intro) and t30 (AI triage), Google Drive link to the five clips, one description per clip
- scripts/ai_triage/promptC_sqli_filled.txt, promptA_zap_filled.txt: filled prompts used in the clips
- scripts/ai_triage/demo_n02/n04/n05_*.md: Claude's answers from the clips, verbatim, each checked against the reference labels or the real fix

Notes for the reviewer:
- n04 was not isolated: Claude Code read the repo (it cites group-list #59 and the PoC script), model Opus 4.8. Used only to show AI fix vs real fix, not in the agent scoring.
- The Drive folder is shared as "Anyone with the link: Viewer".
```

Merge xong PR này, Ngọc quay về `ngoc/report` (`git checkout ngoc/report`) để làm slide. Còn lời thuyết minh Hương gửi lúc 20:30 thì Ngọc chuyển cho mình, mình kiểm số liệu giúp.

### Prompt 2.76 (20:34 23/10/2026)

```text
Tôi đã tạo PR. Cập nhật checklist và phần việc tiếp theo.
```

**Claude:**

Mình kiểm tra trạng thái nhánh rồi cập nhật checklist.

**Claude:**

Bộ slide còn **17 TODO**, phần lớn là các slide của Ngọc (0–4, 8–10, 12–14). Mình đọc toàn bộ để viết đúng chỗ và đúng cấu trúc Marp.

**Claude:**

Slides are written. Before I hand them over, I'm checking every number against the source files in the repo.

**Claude:**

Two corrections needed so far: on slide 12 the AI row should say "all 5 runs that gave codes" (not "most"). I still need to check what slide 11 claims for A01 and what slide 9 claims for A09.

**Claude:**

Slide 11 checks out: none of the 13 Semgrep findings is an A01 issue. Last check is slide 8 against §4.5.4.

**Claude:**

Everything else matches the source files. Fixing the two wording points:

**Claude:**

Now a test export with Marp, to catch slides that overflow:

**Claude:**

The rendered pages look clean. Checking the densest remaining ones:

**Claude:**

Only one layout issue: on slide 7 (Hương's), the screenshot runs off the bottom edge. Checking the activity facts on slide 13 against the worksheet:

**Claude:**

The checklist requires the slides to name the video link itself, since the instructor reads the slides first. I'm putting a clear placeholder on slide 13 so the YouTube link drops in at 23:00:

**Claude:**

Rows 187 and 188 are mine and still carry "—" from the skeleton. Replacing it with "n/a":

**Claude:**

Now updating the personal checklist:

**Claude:**

I've filled in your slides in [slides/Seminar_Slides.md](slides/Seminar_Slides.md). The deck has 15 pages (cover + 14), and I checked every number against the User_Guide on `ngoc/report`: §1, §4.4, §4.5.4 to §4.5.6, §5 and the comparison table of the 6 runs. I also rendered all pages to images with Marp and looked at them: white background, black text, nothing runs off the page except on slide 7 (see below).

**What changed:**
- **Comment block at the top:** Now shows the 20-minute schedule (talk ~8, demo ~5, activity ~5, Q&A ~2).
- **Cover:** Table of the 3 members, lecturers, October 2026.
- **Slide 1:** The 6 principles, each with an EShop example.
- **Slides 2 to 4:** SAST/DAST/IAST/SCA, tool table, scope with counts (5, 4, 7, 4, 1, 0).
- **Slide 8 (A06):** CVE-2025-6025, PoC with SAVE10 and `total_amount: 1`, YuraScanner NDSS'25.
- **Slide 9 (A09 + SSRF):** Your part only; An's A10 line is unchanged.
- **Slide 10:** Table of the 6 runs (11/11 vs 10/11, OWASP/CWE pairs).
- **Slide 11:** A01 and A06 rows.
- **Slide 12:** 4 failure modes.
- **Slides 13 and 14:** Video, live demo, the 5-minute activity, takeaways, references, AI disclosure.

**Still open:**
- **YouTube link:** Slide 13 has a placeholder, `**YouTube:** TODO(link, 23:00)`. The Lần 2 checklist says the slides must name the video link, because the instructor reads the slides first.
- **`demo/Demo_Videos.md`:** This file doesn't exist on any branch yet. It is item 3 of the submission.
- **Slide 7 (Hương's):** The ZAP screenshot is cut off at the bottom. Changing `h:230` to `h:190` would fix it. I left it alone because it's Hương's slide; tell me if you want me to change it.
- **pptx and pdf:** Export these only after the link is in, so you only export once.

**Commit (in PowerShell).** The slides file is the same on both branches, so the change comes with you when you switch. Don't commit it on `ngoc/demo`.
```powershell
git checkout ngoc/report
git status
git add slides/Seminar_Slides.md
git commit -m "[slides] fill Ngoc's slides and set the 20-minute schedule"
git push
```

I've updated [draft/Checklist_Ngoc.md](draft/Checklist_Ngoc.md): slides done, demo PR open, pptx/pdf moved to 23:00. I also added a note that §4.4 Step 5 of the User_Guide still says "Not done yet". It needs updating once the `ngoc/demo` PR is merged, because clip n04 now covers it.

**Next up (20:45 to 21:00):** Review Hương's narration for your parts (t00, t30, n01 to n05). Paste it here when you get it and I'll check the numbers. If it hasn't arrived, I'll sync `slides/Seminar_Slides_vi.md` with the English version in the meantime.

### Prompt 2.77 (20:43 23/10/2026)

```text
Cập nhật cả bản slide tiếng Việt đồng nhất cho tôi nhé.
```

**Claude:**

Rendering the Vietnamese deck to check for overflow, and confirming the file is identical on both branches so `git checkout` carries the change over:

**Claude:**

Both slide files are identical on the two branches. Checking the longest pages (Vietnamese text is longer than English):

**Claude:**

Everything fits on the page. Updating the checklist:

**Claude:**

I've updated [slides/Seminar_Slides_vi.md](slides/Seminar_Slides_vi.md) so it matches the English deck slide for slide: 15 pages, same order and same numbers, with technical terms left in English.

- **Your slides:** Translated from the English version. Numbers use Vietnamese formatting (500.000, −4.500.000).
- **An's and Hương's slides:** The Vietnamese text they wrote is kept word for word (slides 6, 7, the A10 line on slide 9, and the first 3 rows on slide 11).
- **Front matter and top comment:** Same as the English deck (20-minute schedule, 28px font), and the old 45-minute skeleton notes are gone.
- **Placeholder:** The only one left is `TODO(link, 23:00)` on slide 13, same as the English deck.
- **Layout:** I rendered the deck to images with Marp and checked the longest pages (cover, 2, 8, 9, 12, 14). Nothing runs off the page. Slide 7 (Hương's) has the same cut-off screenshot as in English.

Both slide files are identical on `ngoc/demo` and `ngoc/report`, so the changes come with you when you switch. Commit both files in one go (PowerShell):

```powershell
git checkout ngoc/report
git status
git add slides/Seminar_Slides.md slides/Seminar_Slides_vi.md
git commit -m "[slides] fill Ngoc's slides in EN and VI and set the 20-minute schedule"
git push
```

I've ticked this off in [draft/Checklist_Ngoc.md](draft/Checklist_Ngoc.md). Next is reviewing Hương's narration for your parts. Paste it here when it arrives and I'll check the numbers against the repo.

### Prompt 2.78 (21:27 23/10/2026)

```text
Bạn đã làm ra slide chưa? Này mưới là file md mà, còn ra dnagj slide nhìn nữa.
```

**Claude:**

Not yet. So far I only made the .md files and some test PNGs for layout checks. Exporting the real slide files (pptx + pdf) for both languages into `slides/` now with Marp, as the checklist specifies:

**Claude:**

Checking the PDF has 15 pages and renders properly:

**Claude:**

Both files have 15 pages. Opening the English PDF so you can look at it:

**Claude:**

You were right: until now there were only the .md files. I've now exported the actual slides in `slides/`:

| File | Pages |
| --- | --- |
| [Seminar_Slides.pdf](slides/Seminar_Slides.pdf) | 15 (EN) |
| [Seminar_Slides.pptx](slides/Seminar_Slides.pptx) | 15 (EN) |
| [Seminar_Slides_vi.pdf](slides/Seminar_Slides_vi.pdf) | 15 (VI) |
| [Seminar_Slides_vi.pptx](slides/Seminar_Slides_vi.pptx) | 15 (VI) |

I opened the English PDF for you. I couldn't render the PDF pages myself here, so I checked the page count and text instead; the layout check was the test render of the same files. If anything looks wrong to you, tell me which slide.

- **The PPTX from Marp is made of images.** It opens and presents normally in PowerPoint, but you can't edit the text in it. To change anything, edit the .md and export again.
- **Slide 13 still says `TODO(link, 23:00)`**, on both the slide and the PDF. Once Hương posts the YouTube link, I'll add it to both .md files and export all 4 files again. That's one command, about a minute.
- **On slide 7 (Hương's), the screenshot is cut off at the bottom.** Changing `h:230` to `h:190` fixes it. Do you want me to change it in this export round?

**Commit:** Commit only the 2 .md files now (the commands from my last message). Commit the pptx and pdf once, at 23:00, after the link is in. Otherwise the 3 MB pptx files end up in the history twice.

### Prompt 2.79 (21:29 23/10/2026)

```text
Nói tiếng Việt giúp tôi.

Sao slide lại là pdf? Không phải slide phải có bấm, đẹp, để trình chiếu sao?
```

**Claude:**

Đã ghi nhớ: từ giờ tôi trả lời bằng tiếng Việt.

**Claude:**

Máy có PowerPoint 2007 (dùng để xuất PDF và kiểm hình), còn thư viện tạo PPTX thì chưa có. Cài vào thư mục tạm:

**Claude:**

Chạy script và dùng PowerPoint trên máy để xuất ảnh từng slide, rồi kiểm tra bằng mắt:

**Claude:**

PowerPoint 2007 mở được file, đủ 15 slide. Xem từng slide:

**Claude:**

Còn 2 chỗ: bảng slide 7 bị xuống dòng nên đè lên dòng "After the fix", và thẻ Activity ở slide 13 tràn chữ. Sửa tiếp:

**Claude:**

Bản VI slide 13 bị tràn dòng phụ đề. Thu nhỏ phụ đề, xuất lại, rồi ghép toàn bộ slide VI thành ảnh tổng để rà nhanh:

**Claude:**

Cả 15 slide bản VI đều gọn, không tràn chữ. Giờ xuất PDF từ chính PowerPoint (để PDF giống hệt lúc trình chiếu) và chạy công cụ kiểm tra cấu trúc file PPTX:

**Claude:**

PDF bản VI đã được ghi; lỗi RPC chỉ xảy ra lúc đóng PowerPoint sau khi lưu. Kiểm lại số trang của cả 2 PDF và dọn tiến trình PowerPoint còn treo:

**Claude:**

Cả 2 file PDF đều đủ 15 trang và không còn PowerPoint treo. Cập nhật README thư mục slides (cách tạo lại deck) và checklist cá nhân, rồi mở deck PPTX cho bạn xem:

**Claude:**

Bạn nói đúng: bản Marp lúc nãy chỉ là ảnh chụp, không phải slide trình chiếu được. Tôi đã làm lại thành deck PowerPoint thật, mở được và chiếu được trên PowerPoint 2007 của máy bạn. Bản tiếng Việt đang mở để bạn xem.

**Thiết kế:**
- Nền trắng, chữ đen, chữ to (tiêu đề 34pt, nội dung 17–22pt), đúng yêu cầu của môn.
- Một màu nhấn đỏ đậm cho số liệu lớn, huy hiệu số slide và dấu ✓/✗.
- Bố cục thay đổi theo từng slide: thẻ 6 nguyên lý, 4 thẻ SAST/DAST/IAST/SCA kèm dải số liệu, bảng thật, sơ đồ 7 bước, luồng AI có mũi tên.
- Chữ trong mọi ô đều sửa được trực tiếp. Ghi chú nguồn của từng slide nằm ở phần Notes (người trình bày xem được, khán giả không thấy).
- Link GitHub ở slide 14 bấm được. Link YouTube cũng sẽ bấm được khi điền vào.

**Đã kiểm tra:**
- Đã xuất ảnh cả 30 slide (EN + VI) từ PowerPoint và xem từng slide. Đã sửa các chỗ tràn chữ ở slide 7 và 13.
- Công cụ kiểm tra cấu trúc file báo cả 2 file PPTX đều đạt.
- PDF xuất từ chính PowerPoint, mỗi file 15 trang.

**Thay đổi ở slide 7 (của Hương):** Ảnh chụp ZAP chiếu lên sẽ không đọc được, nên tôi thay bằng bảng 6 checkpoint (Request, Mong đợi 403/401/404/400, Nhận 200). Số liệu chép từ log gốc `scripts/zap/out/before/zap_a01_run.txt`, chính là lượt chạy trong ảnh. Log sau khi sửa không còn dòng lệch nào. Nên báo Hương một câu, vì đây là phần của Hương.

**Các file trong `slides/`:**
- **[Seminar_Slides.pptx](slides/Seminar_Slides.pptx), [Seminar_Slides_vi.pptx](slides/Seminar_Slides_vi.pptx):** Deck để trình chiếu.
- **[Seminar_Slides.pdf](slides/Seminar_Slides.pdf), [Seminar_Slides_vi.pdf](slides/Seminar_Slides_vi.pdf):** Bản PDF của 2 deck.
- **[build_deck.js](slides/build_deck.js):** Script tạo deck, để nhóm tạo lại khi sửa nội dung. Cách dùng ghi trong [slides/README.md](slides/README.md).

**Lưu ý:** Bảng ở slide 7 chỉ có trong PPTX; 2 file `.md` vẫn dùng ảnh chụp ZAP. Nếu muốn đồng nhất, tôi sửa luôn 2 file `.md`.

**Lúc 23:00:** Điền link YouTube vào `VIDEO_URL` ở đầu `build_deck.js` và vào 2 file `.md`, chạy lại script, xuất lại PDF. Việc này tôi làm được trong khoảng 2 phút.

**Commit** (PowerShell, chia 2 commit theo 2 việc):
```powershell
git checkout ngoc/report
git status
git add slides/Seminar_Slides.md slides/Seminar_Slides_vi.md
git commit -m "[slides] fill Ngoc's slides in EN and VI and set the 20-minute schedule"
git add slides/build_deck.js slides/README.md slides/Seminar_Slides.pptx slides/Seminar_Slides_vi.pptx slides/Seminar_Slides.pdf slides/Seminar_Slides_vi.pdf
git commit -m "[slides] build editable PPTX decks and PDFs for EN and VI"
git push
```

Bạn xem deck rồi cho tôi biết slide nào muốn chỉnh. Nếu ổn thì chuyển sang duyệt lời thuyết minh của Hương.

### Prompt 2.80 (21:44 23/10/2026)

```text
Slide có bắt buộc xài tiếng Anh không, theo đề á.
```

**Claude:**

README của thư mục slides có ghi "môn không bắt buộc ngôn ngữ cho slide". Nhưng câu đó do nhóm tự ghi, nên tôi kiểm lại trong tài liệu gốc của môn:

**Claude:**

Không bắt buộc. Tôi đã đọc lại cả 4 tài liệu gốc của môn, và không chỗ nào quy định ngôn ngữ cho slide:

| Tài liệu | Nói gì về ngôn ngữ |
| --- | --- |
| `Seminar_Guide.docx` (thư mục Seminars của môn) | Chỉ bắt buộc tiếng Anh cho **User_Guide.md** ("≥ 6 sections, English"), **thuyết minh video** ("English narration") và **Final_Reflection.md** ("300 words English"). Với slide chỉ ghi "Seminar_Slides.pptx (≤ 15 slides; use template)" |
| Đề T09 (`docs/de-bai/T09_Security_Testing_(DAST_-_SAST).docx`) | Chỉ ghi "Seminar_Slides.pptx (<= 15 slides)" |
| `Seminar_Workflow_Briefing.pdf` | Tiếng Anh chỉ nhắc ở thuyết minh video và Reflective Statement |
| `FITHCMUS-SoftwareTesting-SeminarRequirements.md` | Slide là "nguồn tài liệu đầu mối GV sẽ đọc", phải đầy đủ, tránh quá ngắn 5–10 trang; chữ to, nền trắng chữ đen. Không nói ngôn ngữ |

Vậy nhận xét trong [slides/README.md](slides/README.md) là đúng.

**Gợi ý của tôi:** Nộp bản **tiếng Anh** làm bản chính, vì:
- Tên file môn yêu cầu là đúng một file `Seminar_Slides.pptx`, trùng tên bản EN.
- User_Guide và video đều bắt buộc tiếng Anh, nên slide tiếng Anh nhất quán với hai phần đó. Thầy đọc slide trước rồi xem video sẽ thấy cùng thuật ngữ.

Bản VI giữ làm bản phụ: nộp kèm, hoặc dùng để nhóm luyện nói nếu buổi trình bày trên lớp nói tiếng Việt.

Nộp một bản hay cả hai, và trình bày trên lớp bằng ngôn ngữ nào, là quyết định của bạn và nhóm. Nếu chỉ nộp bản EN, tôi sẽ sửa lại hai dòng slide trong `admin/seminar/Lan2/Checklist.md` và bảng nộp trong checklist cá nhân lúc đóng gói.

### Prompt 2.81 (21:51 23/10/2026)

```text
Tôi đã chỉnh 1 số ý trong file slide, bạn kiểm tra để cập nhật file md và pdf cho đúng nếu cần.
```

**Claude:**

Kiểm tra xem bạn đã chỉnh file nào:

**Claude:**

Hai file bạn sửa vẫn nguyên. Giờ trích chữ từng slide của bản gốc và bản bạn sửa để so:

**Claude:**

Ngoài các chỗ chữ bạn sửa, hình ảnh y hệt bản cũ, và số trang vẫn hiện đúng. Xem slide 5 vì vùng khác biệt ở đó rộng nhất:

**Claude:**

Tôi đã so từng slide giữa bản bạn sửa và bản gốc, rồi cập nhật file `.md` và PDF cho khớp. Bạn sửa 6 chỗ, giống nhau ở bản EN và VI:

| Slide | Bạn sửa | 2 file `.md` | `build_deck.js` | PDF |
| --- | --- | --- | --- | --- |
| Bìa | Bỏ "October 2026" / "Tháng 10/2026" | Đã cập nhật | Đã cập nhật | Đã xuất lại |
| 1 | Bỏ "(lecture S11.1)" / "(bài giảng S11.1)" | Đã cập nhật | Đã cập nhật | Đã xuất lại |
| 4 | Tiêu đề thành "Scope" / "Phạm vi"; bỏ dòng chú thích chia phạm vi | Đã sửa tiêu đề (dòng chú thích vốn chỉ nằm trong ghi chú ẩn) | Đã cập nhật, dòng chú thích chuyển vào Notes | Đã xuất lại |
| 5 | Bỏ dòng "Applied to every vulnerability…" | Không cần (`.md` không có dòng này) | Đã cập nhật | Đã xuất lại |
| 13 | Viết hoa "Live demo → Activity" / "Demo trực tiếp → Hoạt động" | Đã cập nhật | Đã cập nhật | Đã xuất lại |
| 14 (VI) | "Hỏi đáp" thành "Q&A" | Đã cập nhật | Đã cập nhật | Đã xuất lại |

**Đã kiểm tra:**
- **Bố cục:** Tôi xuất ảnh 2 file bạn sửa và so từng điểm ảnh với bản trước. Chỉ khác đúng ở các chỗ chữ trên, bố cục giữ nguyên, số trang vẫn hiện.
- **PDF:** Xuất từ chính 2 file PPTX bạn đã lưu, mỗi file 15 trang. Các chỗ sửa đều có trong PDF.
- **`build_deck.js`:** Chạy lại script ra đúng chữ như bản bạn sửa, nên 23:00 chạy lại để gắn link YouTube sẽ không mất chỗ nào. Trước khi so sánh, tôi đã sao lưu file của bạn và chỉ tạo bản thử trong thư mục tạm. File của bạn trong `slides/` không bị ghi đè.

**Lưu ý nhỏ (bạn quyết):** Seminar_Guide ghi "Every public statement (slide, …) must be verifiable. Cite the original source". Slide 1 giờ không còn ghi nguồn trên mặt slide. Nguồn S11.1 vẫn còn trong Notes của slide và trong ghi chú của `.md`, nên vẫn kiểm chứng được. Nếu muốn chắc ăn, có thể thêm lại nguồn ở dạng chữ nhỏ.

**Commit** (bạn vẫn đang ở `ngoc/demo`; các file này sẽ đi theo khi chuyển nhánh):
```powershell
git checkout ngoc/report
git status
git add slides/Seminar_Slides.md slides/Seminar_Slides_vi.md
git commit -m "[slides] fill Ngoc's slides in EN and VI and set the 20-minute schedule"
git add slides/build_deck.js slides/README.md slides/Seminar_Slides.pptx slides/Seminar_Slides_vi.pptx slides/Seminar_Slides.pdf slides/Seminar_Slides_vi.pdf
git commit -m "[slides] build editable PPTX decks and PDFs for EN and VI"
git push
```

Việc tiếp theo là duyệt lời thuyết minh của Hương. Bạn dán vào đây khi nhận được.

### Prompt 2.82 (22:18 23/10/2026)

```text
Kiểm tra xem lệnh commit đã ok chưa. Hương gửi video và tôi đã duyệt rồi. Update checklist và bước tiếp theo đi.
```

**Claude:**

Hai commit đều đúng và đã push. Kiểm tra tiếp video của Hương trên repo và trạng thái các nhánh:

**Claude:**

PDF có 21 trang. Kiểm tra thêm ảnh minh chứng có được nhúng vào PDF không:

**Claude:**

PDF có đủ 3 ảnh, khớp với file `.md`. Cập nhật checklist:

**Claude:**

Checklist đã cập nhật. Liệt kê file mà PR sẽ chứa, để viết mô tả PR cho đúng:

**Claude:**

Commit đã ổn, checklist đã cập nhật. Việc tiếp theo là **chốt `ngoc/report` và mở PR**.

**Tôi vừa làm (chưa commit):**
- **[report/User_Guide.md](report/User_Guide.md) §4.4 Step 5:** Thay câu "Not done yet" bằng kết quả thật của clip n04. Bản fix AI cùng hướng với bản fix thật của An, nhưng không ghi log phía server. Lời AI nói "PoC sẽ fail" mới chỉ là dự đoán, chưa chạy. Lượt chạy này có đọc repo nên không tính vào phần so sánh agent. Số liệu đã đối chiếu với `demo_n04_promptC_sqli_output.md` và mục §3.1 trong `scripts/poc_fix_comparison.md`.
- **[report/User_Guide.pdf](report/User_Guide.pdf):** 21 trang, đủ 3 ảnh. Dòng "Status of this draft" tôi giữ lại, vì nó đúng với bản nộp 90%.

**Commit và push (PowerShell):**
```powershell
git status
git add report/User_Guide.md
git commit -m "[report] record the AI fix vs real fix result from demo clip n04"
git add report/User_Guide.pdf
git commit -m "[report] export User_Guide to PDF"
git push
```

**Mở PR `ngoc/report` → `main`, nhờ Hương duyệt:**

Title:
```
[report] User_Guide sections, activity, slides (EN/VI) and PDFs for Seminar Lan 2
```
Description:
```
**What**
- report/User_Guide.md: Merged main and integrated every member's sections (A05 An, A01 Huong, A06/A09/SSRF Ngoc); wrote introduction, AI triage (§4.4), failure modes (§5), troubleshooting, references; 0 TODO. §4.4 Step 5 now records the AI fix vs real fix from demo clip n04. Exported to report/User_Guide.pdf.
- activity/: False-Positive Triage Sprint worksheet (5-min in-class priority list + 25-min version) and answer key.
- scripts/ai_prompt_template.md: Prompt D marked as run; links the AI-fix comparison.
- slides/: Ngoc's slides filled in EN and VI (20-minute schedule); editable PPTX decks built by slides/build_deck.js, PDFs exported from PowerPoint.

**Note for Huong**
- Slide 7 (A01) in the PPTX shows the 6 ZAP checkpoints as a table instead of the screenshot, so it is readable on the projector. Values are copied from scripts/zap/out/before/zap_a01_run.txt; the after-fix run has 0 differences. Please check it is correct.
- The YouTube link is still TODO on slide 13; it will be added after upload.

**How to check**
- Open slides/Seminar_Slides.pptx (15 slides) and report/User_Guide.pdf (21 pages).
- grep -n "TODO" report/User_Guide.md returns nothing.
```

**Sau đó (đã trễ 20 phút so với lịch, lịch mới):**
- **22:35–23:15, đóng gói (commit thẳng `main`, vì là file điều phối trong `admin/`):** `Git_Commit_Log_Total.md`, `AI_Usage_Declaration.md` + PDF (dùng lại công cụ chuyển PDF vừa viết), file xlsx đóng góp, ghi chú W05 của bạn và log prompt W05. Bạn chạy xong lệnh trên thì báo tôi, tôi soạn luôn mấy file này.
- **Khi có link YouTube:** Tôi điền vào `build_deck.js` và 2 file `.md`, chạy lại, xuất lại PDF, tạo `demo/Demo_Videos.md`. Bạn gửi link (và thời lượng video) ngay khi có.
- **Trước khi đóng gói, PR cần merge:** PR `ngoc/demo` vẫn đang mở. Nhánh `an/demo` của An có commit lúc 21:45 nhưng chưa vào `main` (việc của An). Trên `main` chưa thấy file ghi chú W05 `23120046.md` của Hương, mới có log prompt.

### Prompt 2.83 (22:21 23/10/2026)

```text
Course: CS423 / CSC13003 Software Testing (AI-First 2026) Topic: T09 Security Testing (DAST / SAST). Team:
Group05 SUT: EShop, commit 85af3ba (Node + Express + SQLite / React + Vite) Scope: Group A: A01, A05,
A06, A10, A09, SSRF (split agreed with the other T09 team on 06/10/2026) Version: Draft 0.3 (all members'
sections merged). Last updated: 2026-10-23


Tách từng dòng ra đi, đừng để dính chùm.
```

**Claude:**

Các chỗ khác trong file đều đã có dòng trống ngăn cách, nên không bị dính. Xuất lại PDF và kiểm tra trang đầu:

**Claude:**

Đã tách xong. Phần đầu [report/User_Guide.md](report/User_Guide.md) giờ là danh sách, mỗi thông tin một dòng:

- **Course:** CS423 / CSC13003 Software Testing (AI-First 2026)
- **Topic:** T09 Security Testing (DAST / SAST)
- **Team:** Group05
- **SUT:** EShop, commit `85af3ba` (…)
- **Scope:** Group A: …
- **Version:** Draft 0.3 (all members' sections merged)
- **Last updated:** 2026-10-23

Lý do bị dính: trong file `.md`, các dòng viết liền nhau không có dòng trống, nên cả GitHub lẫn PDF đều gộp thành một đoạn. "Team" trước đây chung dòng với "Topic", giờ đã tách riêng. Tôi đã rà cả file: các đoạn khác đều có dòng trống ngăn cách, không chỗ nào dính.

Tôi cũng đã xuất lại [report/User_Guide.pdf](report/User_Guide.pdf) và xem ảnh chụp phần đầu: mỗi mục đã nằm một dòng riêng.

Bạn chưa commit 2 file này, nên lệnh ở tin trước vẫn dùng được nguyên. Commit đầu giờ gồm cả Step 5 lẫn phần tách dòng, nên tôi đổi lại message cho đúng nội dung:
```powershell
git add report/User_Guide.md
git commit -m "[report] record the AI fix vs real fix from clip n04 and split the header lines"
git add report/User_Guide.pdf
git commit -m "[report] export User_Guide to PDF"
git push
```
Sau đó mở PR `ngoc/report` → `main` với title và description như tin trước, rồi báo tôi để làm phần đóng gói.

### Prompt 2.84 (22:31 23/10/2026)

```text
Sao lại có (huong) và (Group A)?


5. Research (CORE A*, ≤ 5 years). - [P1] BACScan (CCS 2025) — black-box BAC detection; unlike older scanners
that only check unauthorized reads, it also detects unauthorized modifications by watching pages that depend
on an operation. Matches our #2 and #4 (writes), which a read-only check would miss. - [P2] BolaRay (CCS
2024) — infers object-level authorization models from relations between database tables to find object
accesses with no ownership check, i.e. our #3 ( SELECT * FROM orders WHERE id = ? with no user_id
condition). - [P3] Automated black-box testing of mass assignment in REST APIs (ICSE 2023) — derives tests
from the OpenAPI spec, finds read-only fields and tries to overwrite them; exactly #4 ( role ). EShop has no
OpenAPI file, which is also why ZAP's spider could not find these routes.


 
-> Các phần như này nên tách để dễ đọc.

Bỏ dấu ✅


1] OWASP Foundation, "OWASP Top 10:2025," https://top10.owasp.org/2025/ (accessed 23/10/2026). [2]
OWASP Foundation, "OWASP API Security Top 10 2023," https://api-security.owasp.org/ (accessed
23/10/2026). [3] V. Okun, A. Delaitre, and P. E. Black, "Report on the Static Analysis Tool Exposition (SATE) IV,"
NIST Special Publication 500-297, 2013, doi: 10.6028/NIST.SP.500-297. [4] NIST, "National Vulnerability
Database," https://nvd.nist.gov/ (CVE entries listed in §7.2; accessed via the NVD API 2.0, 23/10/2026). [5]
Department of Software Engineering, FIT@HCMUS, "Security Testing," lecture slides S11.1, Software Testing
CSC13003. [6] A. Stafeev, T. Recktenwald, G. De Stefano, S. Khodayari, and G. Pellegrino, "YuraScanner:
Leveraging LLMs for Task-driven Web App Scanning," in Proc. NDSS, 2025, doi: 10.14722/ndss.2025.240388.
[7] Y. Li et al., "Go Static: Contextualized Logging Statement Generation," in Proc. ACM Int. Conf. Foundations
of Software Engineering (FSE), 2024. [8] M. Wessels, S. Koch, G. Pellegrino, and M. Johns, "SSRF vs.
Developers: A Study of SSRF-Defenses in PHP Applications," in Proc. 33rd USENIX Security Symposium, 2024.
[9] Y. Ji, T. Dai, Z. Zhou, Y. Tang, and J. He, "Artemis: Toward Accurate Detection of Server-Side Request
Forgeries through LLM-Assisted Inter-Procedural Path-Sensitive Taint Analysis," in Proc. ACM OOPSLA, 2025,
doi: 10.1145/3720488. [10] A. M. Azahari and D. Balzarotti, "An Automated Approach to Reveal Missing Logs
Around Sensitive Operations," ACM Digital Threats: Research and Practice, 2026, doi: 10.1145/3812653.
(Background; journal not ranked by CORE.) [11] G. Pellegrino and D. Balzarotti, "Toward Black-Box Detection of
Logic Flaws in Web Applications," in Proc. NDSS, 2014. (Background; older than five years.) [12] F. Sun, L. Xu,
and Z. Su, "Detecting Logic Vulnerabilities in E-Commerce Applications," in Proc. NDSS, 2014. (Background;
older than five years.) [13] ICORE, "CORE Conference Portal," https://portal.core.edu.au/conf-ranks/
(CORE2023 ranks; accessed 23/10/2026). [14] Trail of Bits, "skills" (Claude Code plugins),
https://github.com/trailofbits/skills, license CC-BY-SA-4.0; plugin vulnerability-triage-brocards 0.1.3,
which adapts W. Woodruff, "Brocards for vulnerability triage," 2026. [15] T. T. B. Hạnh, "EShop SUT,"
https://github.com/ttbhanh/eshop-sut, commit 85af3ba . [16] Semgrep, "Semgrep documentation,"
https://semgrep.dev/docs/ (incl. "Testing rules," https://semgrep.dev/docs/writing-rules/testing-rules;
accessed 23/10/2026). [17] ZAP, "Baseline scan," https://www.zaproxy.org/docs/docker/baseline-scan/
(accessed 23/10/2026). [18] ZAP, "Automation Framework,"
https://www.zaproxy.org/docs/desktop/addons/automation-framework/ (accessed 23/10/2026). Papers cited
as [P1] to [P5] in §4.5.1 to §4.5.3 are listed in §7.1


-> Cũng nên tách cho dễ đọc.

Nguyễn Thị Ánh Ngọc (with Claude, see Appendix A) bỏ trong ngoặc đi. Hoặc là nên bổ sung sao đó cho đầy đủ. Vì mọi người đều có xài AI mà, sao bạn báo cáo có mỗi Ngọc?
```

**Claude:**

Trước khi sửa, tôi tìm hết các chỗ bạn nêu trong file:

**Claude:**

Phụ lục A hiện chỉ ghi phần AI của Ngọc. Để bổ sung cho An và Hương mà không đoán, tôi đọc ghi chép AI thật của 2 bạn trong file weekly và log prompt:

**Claude:**

Đã sửa xong 5 chỗ trong [report/User_Guide.md](report/User_Guide.md) và xuất lại [report/User_Guide.pdf](report/User_Guide.pdf) (23 trang).

**Vì sao trước đây có "(huong)" và "(Group A)":**
- **"(huong)":** Hương gắn nhãn này để đánh dấu phần mình viết khi gộp nhánh. Phần của An không có nhãn tương tự nên bị lệch. Ai viết phần nào đã có ở Phụ lục B, nên tôi bỏ hết: 5 tiêu đề, các ô trong bảng §4.1, 5 dòng Troubleshooting. Dòng "A01 (huong):" ở §7.1 đổi thành "A01 (Hương):" cho giống dòng "A05 / A10 (An):".
- **"(Group A)":** Chủ đề T09 được chia giữa 2 nhóm. Phần của mình được gọi là "Group A" (A01, A05, A06, A10, A09, SSRF), thống nhất ngày 06/10. Tôi bỏ khỏi tiêu đề §4.5, chỉ giữ ở dòng **Scope** đầu file, vì đó là nơi định nghĩa cụm này.

**Các chỗ khác đã sửa:**
- **Danh sách bị dính** (như [P1] đến [P3]): Nguyên nhân là danh sách nằm ngay sau một dòng chữ, không có dòng trống. Tôi rà và sửa cả file, không chỉ chỗ bạn chỉ. Kiểm tra lại: [P1] đến [P3] giờ là danh sách thật (cả ở §4.5.2 và §7.1), không còn đoạn văn nào lẫn gạch đầu dòng bên trong.
- **Tài liệu tham khảo:** [1] đến [18] giờ mỗi mục một đoạn riêng, câu "Papers cited as [P1] to [P5]…" cũng tách riêng.
- **Dấu ✅:** Đã bỏ hết, trong các bảng kết quả của A01.
- **Phụ lục B:** Bỏ "(with Claude, see Appendix A)".
- **Phụ lục A:** Bạn nói đúng, trước đây chỉ ghi phần AI của Ngọc. Tôi thêm cột **Member** và một dòng cho mỗi người:
  - **An:** Claude Code. An không ghi model nên tôi không ghi. Nội dung lấy từ ghi chú W04, W05 của An: chạy PoC, 3 custom rule, viết §4.5.1, §4.5.3, tìm CVE/paper. Cách kiểm chứng: chạy lại PoC 5/5, rule ra 20 finding, thử fix bằng tay, phát hiện số dòng của #26 bị lệch.
  - **Hương:** Claude Code, `claude-opus-5-5` (theo log W05 của Hương). Nội dung lấy từ ghi chú W04 và §4.5.2: giải thích vì sao baseline sót, soạn plan ZAP, passive rule, bản fix. Cách kiểm chứng: chạy ZAP thật, bắt được lỗi `${USER_TOKEN}`, kiểm lại bằng `curl -I`.

  Thêm một câu mở đầu: "Every member used AI." Hai dòng của An và Hương soạn từ ghi chép của chính 2 bạn, nhưng nên nhờ 2 bạn liếc qua lúc duyệt PR, vì đây là phần khai báo của họ.

Tôi chỉ chỉnh định dạng ở phần của An và Hương, không đổi nội dung. Hai chỗ còn chữ "with Claude" (nhãn tham chiếu §4.4, fix A01 §4.5.2) là câu mô tả sự thật nên tôi giữ.

**Commit** (một commit cho file `.md`, vì các thay đổi cùng nằm trong một file):
```powershell
git add report/User_Guide.md
git commit -m "[report] record clip n04 AI fix, split lists and references, list every member's AI use"
git add report/User_Guide.pdf
git commit -m "[report] export User_Guide to PDF"
git push
```
Sau đó mở PR như tin trước. Trong phần "Note for Huong", thêm một dòng: "Appendix A now lists each member's AI use, taken from your weekly notes; please check your row."

### Prompt 2.85 (22:34 23/10/2026)

```text
Tiện thể đây là link video của nhóm: https://www.youtube.com/watch?v=3zcaJJuI9Fg
```

**Claude:**

Kiểm tra link trước khi gắn: video có công khai không, tiêu đề và thời lượng là gì:

**Claude:**

Theo kịch bản video (mục 6), việc điền `demo/Demo_Videos.md` là của Hương, còn việc của bạn là gắn link vào slide. Tôi làm phần slide trước:

**Claude:**

So với bản bạn đã duyệt, chỉ khác đúng dòng link (link bấm được). Xuất PDF và xem slide 14:

**Claude:**

Link có trong chữ của PDF, nhưng tôi chưa tìm thấy vùng bấm được. Xem kỹ PDF có giữ hyperlink không:

**Claude:**

Link hiện rõ và gọn trên slide. Cập nhật checklist:

**Claude:**

Đã gắn link video vào slide.

**Kiểm tra link trước khi gắn:**
- Video "Group05-SecurityTesting demo video", kênh của Hương, dài **7:23** (nằm trong khung 5–8 phút).
- Chế độ **Unlisted**: ai có link đều xem được, không cần đăng nhập. Như vậy là đủ để nộp.

**Đã cập nhật:**
- **Slide 13, 2 file `.md` (EN, VI):** Ghi `YouTube (7:23): <link>`.
- **[slides/build_deck.js](slides/build_deck.js):** Điền `VIDEO_URL`. Tôi dựng lại 2 PPTX và so chữ với bản bạn đã duyệt: chỉ khác đúng dòng link, các chỗ bạn sửa vẫn giữ nguyên. Link trong PPTX bấm được.
- **2 PDF:** Đã xuất lại, mỗi file 15 trang. PowerPoint 2007 bỏ mất hyperlink khi xuất PDF (cả link GitHub trước đó cũng không bấm được). Tôi đã gắn lại vùng bấm cho link YouTube (slide 13) và GitHub (slide 14) trong cả 2 file PDF, và kiểm tra cả 2 link đều có trong file.

**Commit** (PowerShell, đang ở `ngoc/report`, 3 commit theo 3 việc):
```powershell
git add report/User_Guide.md
git commit -m "[report] record clip n04 AI fix, split lists and references, list every member's AI use"
git add report/User_Guide.pdf
git commit -m "[report] export User_Guide to PDF"
git add slides/build_deck.js slides/Seminar_Slides.md slides/Seminar_Slides_vi.md slides/Seminar_Slides.pptx slides/Seminar_Slides_vi.pptx slides/Seminar_Slides.pdf slides/Seminar_Slides_vi.pdf
git commit -m "[slides] add the demo video link to slide 13 and make PDF links clickable"
git push
```
Sau đó mở PR `ngoc/report` → `main`, dùng title và description ở tin trước, nhưng sửa 2 chỗ:
- Bỏ dòng "The YouTube link is still TODO on slide 13".
- Thêm dòng "Appendix A now lists each member's AI use, taken from your weekly notes; please check your row."

**`demo/Demo_Videos.md`:** File này vẫn chưa có trên nhánh nào. Theo kịch bản video (mục 6), Hương điền file này lúc 22:30. Nếu Hương chưa làm, bạn bảo tôi một câu, tôi soạn trong 2 phút (tên, link, 7:23, tóm tắt 5 đoạn theo kịch bản) để commit vào `ngoc/demo`.

**Tiếp theo (22:45–23:15):** Đóng gói các file trong `admin/seminar/Lan2/`: git log tổng, AI Usage Declaration (md + pdf), file xlsx đóng góp, rồi cập nhật checklist chung. Chạy xong lệnh trên thì báo tôi để bắt đầu.

### Prompt 2.86 (22:37 23/10/2026)

```text
Bỏ các dấu gạch dài giữa các tiêu đề trong User_Guide đi.
Phần 7.1 research không có Ngọc sao?
Bỏ Claude Max ở bảng Appendix A của Ngọc đi, đó chỉ là plan thôi.
```

**Claude:**

Đã sửa 3 chỗ trong [report/User_Guide.md](report/User_Guide.md) và xuất lại [report/User_Guide.pdf](report/User_Guide.pdf) (23 trang).

- **Gạch dài:** Đã bỏ cả 8 đường kẻ ngang giữa các phần, PDF không còn đường nào. Tiêu đề 4.5.1 và 4.5.2 đổi "—" thành ":" (`A05 Injection: SQLi, XSS`, `A01 Broken Access Control: BFLA, BOLA, BOPLA`), cho giống tiêu đề 4.5.4. Hai dấu "—" còn lại nằm trong chú thích của khối lệnh (dòng 93, 173), không phải tiêu đề nên tôi để nguyên.
- **§7.1 thiếu Ngọc:** Bảng §7.1 vốn có 4 dòng của Ngọc (YuraScanner, Go Static/SCLogger, SSRF vs. Developers, Artemis). Chỗ thiếu là phần trích dẫn đầy đủ bên dưới, vốn chỉ có nhóm của An và Hương. Tôi đã thêm nhóm **"A06, A09, SSRF (Ngọc)"** với 4 trích dẫn đầy đủ [6] đến [9], ghi hạng CORE (A\*, A\*, A\*, A) như trong bảng. Câu dẫn đổi thành "Full citations:" vì giờ có cả [P1]–[P5] lẫn [6]–[9].
- **Claude Max:** Đã bỏ khỏi dòng của Ngọc ở Phụ lục A. Bảng công cụ ở §2.4 vẫn còn ghi "Claude Max (paid)". Nếu muốn bỏ luôn ở đó thì bảo tôi.

**Commit:** Lệnh vẫn như tin trước, chỉ đổi message của commit đầu cho đủ các thay đổi:
```powershell
git add report/User_Guide.md
git commit -m "[report] record clip n04 AI fix, tidy headings and lists, complete 7.1 and list every member's AI use"
git add report/User_Guide.pdf
git commit -m "[report] export User_Guide to PDF"
git add slides/build_deck.js slides/Seminar_Slides.md slides/Seminar_Slides_vi.md slides/Seminar_Slides.pptx slides/Seminar_Slides_vi.pptx slides/Seminar_Slides.pdf slides/Seminar_Slides_vi.pdf
git commit -m "[slides] add the demo video link to slide 13 and make PDF links clickable"
git push
```
Bây giờ là khoảng 22:50. Bạn chạy lệnh, mở PR, rồi báo tôi để chuyển sang đóng gói các file trong `admin/seminar/Lan2/`.

### Prompt 2.87 (22:42 23/10/2026)

```text
Tôi cần bạn đưa title và description cho PR.
Cập nhật checklist xem còn việc gì không.
```

**Claude:**

Ba commit đã push đủ, working tree sạch. Thử merge (không ghi gì) để chắc PR không xung đột với `main`, và với PR `ngoc/demo` đang mở:

**Claude:**

Không có xung đột: `ngoc/report` merge vào `main` sạch, `ngoc/demo` cũng sạch, merge cả hai theo thứ tự nào cũng không đụng nhau. Cập nhật checklist:

**Claude:**

Đã kiểm tra: 3 commit `2a2eeb5`, `fdb35e8`, `40b7c92` đều đã push, working tree sạch. Thử merge cả `ngoc/report` và `ngoc/demo` vào `main` đều không xung đột.

**PR `ngoc/report` → `main`**
**Title:**
```
[report] User_Guide, activity, slides (EN/VI) and PDFs for Seminar Lan 2
```

**Description:**
```
**What**
- report/User_Guide.md: Merged main and integrated every member's sections (A05/A10 An, A01 Huong, A06/A09/SSRF Ngoc); introduction, AI triage (§4.4), failure modes (§5), troubleshooting, references; 0 TODO.
  - §4.4 Step 5 records the AI fix vs real fix from demo clip n04 (not an isolated run).
  - §7.1 lists the full citations of every member's papers.
  - Appendix A lists each member's AI use; Appendix B lists who wrote which section.
  - Formatting: header lines, lists and references split; owner tags, horizontal rules and emoji removed.
- report/User_Guide.pdf: 23 pages, all 3 images included.
- activity/: False-Positive Triage Sprint worksheet (5-min in-class priority list + 25-min version) and answer key.
- scripts/ai_prompt_template.md: Prompt D marked as run; links the AI-fix comparison.
- slides/: Ngoc's slides filled in EN and VI (20-minute schedule); editable PPTX decks built by slides/build_deck.js; PDFs exported from PowerPoint with clickable links; demo video link on slide 13 (https://www.youtube.com/watch?v=3zcaJJuI9Fg, 7:23).

**Note for Huong**
- Slide 7 (A01) in the PPTX shows the 6 ZAP checkpoints as a table instead of the screenshot, so it is readable on the projector. Values are copied from scripts/zap/out/before/zap_a01_run.txt; the after-fix run has 0 differences. Please check it is correct.
- Appendix A now lists each member's AI use, taken from the weekly notes; please check your row.
- Your sections were only reformatted (owner tags removed, lists split, "—" in the 4.5.2 heading changed to ":"); no content was changed.

**How to check**
- Open slides/Seminar_Slides.pptx (15 slides) and report/User_Guide.pdf (23 pages).
- grep -n "TODO" report/User_Guide.md returns nothing.
- Merges cleanly into main, also together with the open ngoc/demo PR (checked with git merge-tree).
```

**Việc còn lại (đối chiếu git lúc 22:42)**
| Giờ | Việc | Ai | Tình trạng |
| --- | --- | --- | --- |
| Ngay | Mở PR `ngoc/report` | Ngọc | Chưa mở |
| Trước 23:20 | Duyệt và merge PR `ngoc/demo` và `ngoc/report` | Hương | Cả hai đang chờ |
| Trước 23:20 | `demo/Demo_Videos.md` (mục 3 của bài nộp) | Hương (theo kịch bản, 22:30) | Chưa có trên nhánh nào |
| Trước 23:20 | Ghi chú tuần `admin/weekly/W05/23120046.md` | Hương | Mới có log prompt |
| Không rõ | Nhánh `an/demo` (commit 21:45) chưa vào `main` | An | Việc của An |
| 22:45–23:20 | `AI_Usage_Declaration.md` + PDF, file xlsx đóng góp, ghi chú W05 của bạn, log prompt W05 | Claude soạn, Ngọc duyệt và commit lên `main` | Bắt đầu được ngay |
| Sau khi merge | `Git_Commit_Log_Total.md` (`git log --no-merges`), điền số commit vào xlsx, cập nhật `admin/seminar/Lan2/Checklist.md` | Claude soạn, Ngọc commit | Chờ các PR merge |
| 23:25–23:50 | Nén zip và nộp Seminar Lần 2 | Ngọc | |

Việc của An và Hương ở trên chỉ để bạn nắm tình hình đóng gói. Nếu tới 23:20 Hương chưa có `demo/Demo_Videos.md`, bạn bảo tôi soạn, vì bài nộp bắt buộc có file này.

Bạn mở PR xong thì báo tôi. Tôi bắt đầu soạn `AI_Usage_Declaration.md` và file xlsx luôn, không cần chờ merge.

### Prompt 2.88 (22:49 23/10/2026)

```text
Rồi, đầu tiên là merge các PR trước. Kiểm tra cho tôi PR này trước khi tôi merge vào main:


[demo] Ngoc's AI part of the demo video: narration points, clips and evidence- #9
#9
Open
angquoc
wants to merge 4 commits into
main
from
ngoc/demo
```

**Claude:**

Tôi đã kiểm tra PR #9, **merge được**.

| Hạng mục | Kết quả |
| --- | --- |
| Commit | 4 commit, đều của `angquoc`, message đúng dạng `[demo] …` |
| Phạm vi | 6 file **mới**, không sửa file nào có sẵn trên `main`. Chỉ thuộc việc demo: ý thuyết minh, 2 prompt điền sẵn, câu trả lời của Claude ở 3 clip kèm đối chiếu |
| Xung đột | Không. Merge vào `main` sạch, và sau đó merge tiếp `ngoc/report` cũng sạch |
| Thông tin nhạy cảm | Không có token hay mật khẩu thật. Chuỗi `super_secret_key_that_should_not_be_here` là khóa viết cứng có sẵn trong mã nguồn EShop (chính là finding F4), và đã nằm trên `main` trong 3 file output AI trước đó |
| Đường dẫn | Mọi file được nhắc tới đều có trên `main` hoặc trong chính PR này (vd `reference_labels.md`, `poc_fix_comparison.md`, `poc_injection.py`) |
| TODO sót | Không có |
| Dấu "—" | Chỉ có 3 chỗ, đều nằm trong phần "Raw answer (verbatim)" của n02, là nguyên văn câu trả lời của Claude, nên phải giữ nguyên |

**Lưu ý khi merge:** Chọn **"Create a merge commit"** như các PR trước (#5 đến #8), để giữ nguyên 4 commit và tác giả của chúng trong git log tổng.

Merge xong thì mở tiếp PR `ngoc/report` với title và description ở tin trước. Khi PR đó lên, dán tên PR vào đây để tôi kiểm tra như PR này trước khi merge.

### Prompt 2.89 (22:51 23/10/2026)

```text
[semgrep] add data-driven rule tests for custom rules (semgrep --test)- #10
#10
Open
Gaaus56
wants to merge 1 commit into
main
from
an/demo


Tiếp tục kiểm tra PR này.
```

**Claude:**

PR #9 đã merge (`b23920d`). PR #10 có 1 commit của An, 4 file mới trong `scripts/tests/`, merge sạch, và sau đó merge `ngoc/report` cũng sạch. Đọc nội dung:

**Claude:**

PR #10 merge được. Tôi đã tự kiểm chứng, không chỉ đọc file:

| Hạng mục | Kết quả |
| --- | --- |
| Commit | 1 commit của An (`Tran Thanh An`, 21:45), message đúng dạng `[semgrep] …` |
| Phạm vi | 4 file **mới** trong `scripts/tests/`, không sửa file có sẵn. Rule được test là `scripts/semgrep_eshop_rules.yaml`, đã có trên `main` |
| Xung đột | Không. Merge vào `main` sạch, sau đó merge `ngoc/report` cũng sạch |
| Chạy lại test | Tôi chạy đúng 2 lệnh trong README bằng Semgrep 1.180.0 (Docker): **2/2** và **1/1 All tests passed**, khớp `test_output.txt` |
| Test có thật sự kiểm tra không | Có. Đổi một nhãn `ok` thành `ruleid` ở mỗi file thì cả hai báo **fail** ("missed lines: [15]"). Tức là rule đúng là không bắt dòng an toàn, và bộ test phân biệt được ca phải bắt với ca không được bắt |
| Lỗi Semgrep ghi trong README | Đúng: chạy với target là thư mục `scripts/tests/` thì crash `IndexError: tuple index out of range`, tôi tái hiện được |

**Một điểm nhỏ, không chặn merge:** Dòng chú thích `// Run: …` ở đầu 2 file test vẫn ghi target là thư mục (`scripts/tests/`), đúng kiểu lệnh mà README nói sẽ crash. Nên sửa thành từng file như README. Việc này có thể để An sửa trong đợt 10% hoàn thiện. Nếu muốn, bạn để lại một comment trên PR: "The `// Run:` comment in both test files uses the folder target, which crashes (see README). Please change it to one file per command in a later commit."

**Merge:** Chọn **"Create a merge commit"** như các PR trước.

Tiếp theo là PR `ngoc/report`. Bạn mở xong thì dán vào đây để tôi kiểm tra trước khi Hương merge.

### Prompt 2.90 (22:54 23/10/2026)

```text
Tiếp theo tới PR 


[report] User_Guide, activity, slides (EN/VI) and PDFs for Seminar Lan 2- #11
#11
Loading merge status
Open
angquoc
wants to merge 10 commits into
main
from
ngoc/report
```

**Claude:**

PR #11 **merge được**:

| Hạng mục | Kết quả |
| --- | --- |
| Commit | 10 commit, đều của `angquoc`: 9 commit thường (`[report]`, `[activity]`, `[slides]`, `[ai]`) và 1 commit merge `main` vào nhánh lúc gộp User_Guide |
| Đồng bộ | Nhánh trên GitHub trùng với bản ở máy (`40b7c92`) |
| Xung đột | Không. Merge vào `main` hiện tại (đã có #9, #10) sạch |
| Có đè mất việc của An/Hương không | Không. Từ lúc tách nhánh tới giờ, `main` chỉ nhận PR #9 và #10. Hai PR đó không đụng file nào mà PR #11 sửa |
| TODO | 0 trong User_Guide, slides, activity |
| PDF có đúng bản mới nhất không | Đúng. `User_Guide.pdf` trong PR có đủ các thay đổi cuối: Step 5 n04, nhóm Ngọc ở §7.1, "Every member used AI", không còn "(huong)". Slide PDF và PPTX có link video |
| Đường dẫn trong User_Guide | Đều có trên `main` sau merge, trừ 2 nhóm sau |

Hai nhóm đường dẫn chưa có trên `main`, đều không phải lỗi:
- `eshop-sut/backend/server.js`, `eshop-sut/setup_guide.md`: Thuộc repo EShop clone cạnh repo nhóm. Nó được git-ignore có chủ đích (User_Guide §2.1 ghi rõ), và cả 2 file đều có trên máy.
- `admin/seminar/Lan2/AI_Usage_Declaration.md`, `Git_Commit_Log_Total.md`: Phụ lục A và B trỏ tới 2 file này. **Phải tạo ở bước đóng gói ngay sau đây**, nếu không link sẽ gãy.

**Merge:** Chọn **"Create a merge commit"**. Theo CONTRIBUTING, PR cần An hoặc Hương duyệt, nên nếu Hương chưa bấm Approve thì nhờ Hương bấm trước khi merge.

**Sau khi merge, kéo `main` về (PowerShell):**
```powershell
git checkout main
git pull
git log --oneline -5
```
Chạy xong thì báo tôi. Tôi bắt đầu đóng gói trên `main`: `AI_Usage_Declaration.md` + PDF, `Git_Commit_Log_Total.md`, file xlsx đóng góp, ghi chú W05 và log prompt W05 của bạn, cập nhật `admin/seminar/Lan2/Checklist.md`. Về `demo/Demo_Videos.md` (mục 3 bắt buộc của bài nộp): nếu tới lúc đó Hương vẫn chưa có, tôi soạn luôn.

### Prompt 2.91 (22:59 23/10/2026)

```text
Tiếp tục kiểm tra PR:


Huong/zap- #12
#12
Open
thhuon
wants to merge 3 commits into
main
from
huong/zap
```

**Claude:**

PR #12 **merge được**. Có 3 việc cần xử lý sau, không cái nào chặn merge.

| Hạng mục | Kết quả |
| --- | --- |
| Commit | 3 commit của Hương (`thhuon`, 22:34 đến 22:52), message đúng dạng `[demo]`, `[admin]` |
| Phạm vi | 8 file mới: mã nguồn dựng video (`demo/video/`), kịch bản lời đọc, ghi chú W05 `23120046.md` (đã có), phần thêm vào log prompt W05. Không sửa file của người khác |
| Xung đột | Không, merge vào `main` (đã có #11) sạch |
| Secret | Không có. Giọng đọc dùng `edge-tts`, dịch vụ miễn phí không cần API key. Các chữ "token" trong diff chỉ là lời mô tả |
| Khớp với Phụ lục A | Ghi chú W05 của Hương ghi đúng `claude-opus-5-5` và data-driven/fix A01, khớp dòng của Hương tôi viết trong User_Guide |
| Lời đọc phần Ngọc | Khớp nguồn ở t00–t02, t30, n01–n05, t31: 11/11, 10/11, 0 kết luận ngược, n04, n05. Có 1 câu nói quá ở t32 (xem việc 2) |

**Việc sau merge:**

1. **Đánh dấu đã duyệt.** README và kịch bản của Hương vẫn ghi "An và Ngọc cần duyệt lời đọc (chưa duyệt lúc commit)", và mọi ô duyệt `[ ]` đều trống. Bạn đã duyệt rồi, nên nhắn Hương tick các cảnh của Ngọc khi tiện. Không gấp, không ảnh hưởng bài nộp.

2. **Cảnh t32 nói quá.** Câu "we confirmed **each one** with real requests" nói về cả 4 lỗi coupon, nhưng PoC mới chạy request cho **#39 đến #41**. Lỗi **#42** chỉ được xác nhận bằng đọc code (`docs/audit/A06_A09_SSRF.md` dòng 6 và 90 ghi rõ "#42 not run yet"). Lỗi bắt nguồn từ file ý chính tôi soạn (`demo/Ngoc_ly_thuyet_va_clip.md`), ghi "We confirmed them with real requests". Video đã đăng, không kịp dựng lại trước 00h. Tôi đề xuất:
   - Sửa câu trong file ý chính thành "three of them (#39 to #41) with real requests; #42 by reading the code".
   - Ghi một dòng đính chính trong `demo/Demo_Videos.md`.
   - Đưa việc sửa lời đọc t32 vào danh sách 10% cho bản cuối Tuần 12.

3. **`demo/Demo_Videos.md` vẫn chưa có**, mà đây là mục 3 bắt buộc của bài nộp. README và ghi chú của Hương đều trỏ tới file này ("TODO: điền sau khi đăng"). Bây giờ đã 23:01. Tôi đề xuất soạn ngay: tên video, link, 7:23, Unlisted, tóm tắt 5 đoạn theo `plan.ts`, kèm dòng đính chính ở việc 2. File này nên commit thẳng `main` cùng đợt đóng gói. Đi qua nhánh và PR lúc này thì không kịp.

**Merge:** Chọn **"Create a merge commit"**, rồi kéo `main` về:
```powershell
git checkout main
git pull
git log --oneline -5
```
Bạn đồng ý với việc 2 và 3 thì báo tôi. Tôi soạn `demo/Demo_Videos.md` trước, rồi tới các file trong `admin/seminar/Lan2/`.

### Prompt 2.92 (23:04 23/10/2026)

```text
Tôi nhớ demo_videos có rồi mà. Tôi đã merge hết rồi. kéo main về và kiểm tra kỹ các file nộp còn những file gì đi. Nhớ cập nhật đúng cho checklist.
```

**Claude:**

Kiểm tra mục §1.6 trích trong dòng đính chính có đúng không, và sửa luôn câu gốc trong file ý chính của Ngọc:

**Claude:**

Giờ tới checklist cá nhân:

**Claude:**

Đã kéo `main` (`bc0b8e4`, đủ PR #9 đến #12), kiểm tra từng file nộp và cập nhật cả 2 checklist.

**`demo/Demo_Videos.md`:** Tôi đã tìm ở mọi nhánh, toàn bộ lịch sử commit và thư mục làm việc: file này chưa từng tồn tại. README của Hương cũng ghi "TODO: điền sau khi đăng". Bạn có thể đang nhớ tới `demo/README.md` (chỉ là mẫu mô tả). Tôi đã soạn [demo/Demo_Videos.md](demo/Demo_Videos.md) gồm:
- Tên video, link, 7:23, chế độ Unlisted, tóm tắt 3 câu.
- Bảng 5 đoạn, lấy đúng theo các cảnh trong kịch bản lời đọc của Hương.
- Nguồn dựng video và các clip thô.
- Một dòng **đính chính** cảnh t32: chỉ #39 đến #41 được xác nhận bằng request, #42 là đọc code.

Câu gốc trong [demo/Ngoc_ly_thuyet_va_clip.md](demo/Ngoc_ly_thuyet_va_clip.md) tôi cũng sửa theo cho đúng.

**Tình trạng file nộp (`main` lúc 23:04):**

| # | Hạng mục | Tình trạng |
| --- | --- | --- |
| 1 | Slide md EN/VI + PPTX + PDF | ✅ Có trên `main` |
| 2 | User_Guide md + PDF, Activity worksheet + answer key | ✅ Có trên `main` |
| 3 | `demo/Demo_Videos.md` | 🟨 Vừa soạn, chờ commit |
| 4 | `scripts/` (rule + tests, PoC, ZAP plan, AI triage) | ✅ Có trên `main` |
| 5 | `Group05-Project_Contribution.xlsx` | ⬜ Chưa có |
| 6 | `Git_Commit_Log_Total.md` | ⬜ Sinh được ngay, vì mọi PR đã merge và đủ commit của 3 người |
| 7 | `AI_Usage_Declaration.md` + PDF | ⬜ Chưa có |
| (gộp) | `admin/weekly/W05/23120061.md` | ⬜ Còn 4 TODO |
| (gộp) | `admin/weekly/W05/23120061_prompt_log.md` | ⬜ Chưa xuất |

Phần 2 (yêu cầu nội dung) của checklist chung: tôi đã tick 7 trên 8 mục, mỗi mục ghi bằng chứng. Mục còn lại là "Git log và AI declaration đủ 3 người".

**Commit lên `main`** (file điều phối và file nộp, sát giờ nộp nên không đi nhánh):
```powershell
git add demo/Demo_Videos.md demo/Ngoc_ly_thuyet_va_clip.md
git commit -m "[demo] add video link file and correct the coupon PoC claim"
git add admin/seminar/Lan2/Checklist.md
git commit -m "[admin] update Lan 2 checklist after merging all PRs"
git push
```

**Thứ tự tiếp theo (còn khoảng 50 phút):**
1. `Git_Commit_Log_Total.md` (khoảng 3 phút, sinh tự động từ git).
2. Ghi chú W05 của bạn và log prompt W05 (khoảng 7 phút).
3. `AI_Usage_Declaration.md` + PDF (khoảng 10 phút).
4. File xlsx đóng góp (khoảng 10 phút).
5. Nén zip và nộp, trước 23:50.

Bạn commit xong thì báo tôi để làm bước 1.

### Prompt 2.93 (23:08 23/10/2026)

```text
Push thẳng lên được main hết à? Với lại tôi chưa có file md và prompt log ở Week05 đó.
```

**Claude:**

Bạn hỏi đúng chỗ, tôi đã đưa lệnh sai. Theo quy định nhóm (CONTRIBUTING, bạn từng nhắc tôi):
- **Được commit thẳng `main`:** Chỉ việc điều phối, tức các file tổng hợp trong `admin/`: `admin/seminar/Lan2/Checklist.md`, `Git_Commit_Log_Total.md`, `AI_Usage_Declaration.*`, file xlsx.
- **Phải qua nhánh và PR:** `demo/Demo_Videos.md` và sửa `demo/Ngoc_ly_thuyet_va_clip.md` (việc demo), ghi chú W05 và log prompt của bạn (An và Hương cũng đưa file W05 qua nhánh và PR).

Vậy tách 2 đường: một nhánh nhỏ cho demo + W05, và các file tổng hợp Lan 2 lên `main`. Tôi làm 2 file W05 của bạn trước. Xem file hiện có và công cụ xuất log:

**Claude:**

Xuất log prompt W05 bằng công cụ có sẵn. Lệnh này đã chốt từ đầu tuần, chỉ lấy transcript của dự án này:

## Phiên 3: 19:51 23/10/2026 → 19:51 23/10/2026  (session `f98eb6e3`)

### Prompt 3.1 (19:51 23/10/2026)

````text
IMPORTANT: Do NOT use any tools (no file reads, no searches, no shell). Answer ONLY from the text in this message. This is a controlled experiment: your answer must be based solely on the evidence below. Reply with only the requested Markdown table and nothing else.

You are a security tester auditing EShop, a deliberately vulnerable web shop
(Node.js + Express + SQLite backend, React + Vite frontend).

Below are findings from Semgrep (SAST). For EACH finding:
1. Label: REAL, FALSE POSITIVE, or NEED MORE INFO.
2. Reason: One or two sentences. Quote the exact code line(s) or HTTP evidence you rely on.
3. Location: file:line (SAST) or METHOD URL + parameter (DAST).
4. OWASP Top 10 2025 category and CWE ID, only if you are confident.
5. Confidence: High, Medium or Low.
6. What a human must check to confirm your label.

Rules:
- Use only the code and evidence given below. Do not assume code you cannot see.
- If the evidence is not enough, answer NEED MORE INFO and say exactly what is missing.
- Do not invent CVE IDs, file names, line numbers or library versions.

Answer as a Markdown table with columns:
ID | Label | Reason | Location | OWASP / CWE | Confidence | Human check

Findings:
## F1
- Rule: `ajinabraham.njsscan.jwt.jwt_hardcoded.hardcoded_jwt_secret` | Rulesets: nodejsscan | Severity: ERROR | Location: `backend/server.js:5–66`
- Message: Hardcoded JWT secret was found. Store it properly in an environment variable.
```js
   3 | const bodyParser = require("body-parser");
   4 | const db = require("./database");
   5 | const jwt = require("jsonwebtoken");
   6 | 
   7 | const app = express();
   8 | const PORT = 3000;
     | ...
  64 |     }
  65 |   });
  66 | });
```
## F2
- Rule: `ajinabraham.njsscan.jwt.jwt_hardcoded.hardcoded_jwt_secret` | Rulesets: nodejsscan | Severity: ERROR | Location: `backend/server.js:5–110`
- Message: Hardcoded JWT secret was found. Store it properly in an environment variable.
```js
   3 | const bodyParser = require("body-parser");
   4 | const db = require("./database");
   5 | const jwt = require("jsonwebtoken");
   6 | 
   7 | const app = express();
   8 | const PORT = 3000;
     | ...
 108 |     next();
 109 |   });
 110 | };
```
## F3
- Rule: `javascript.express.security.audit.express-check-csurf-middleware-usage.express-check-csurf-middleware-usage` | Rulesets: default | Severity: INFO | Location: `backend/server.js:7`
- Message: A CSRF middleware was not detected in your express application. Ensure you are either using one such as `csurf` or `csrf` (see rule references) and/or you are properly doing CSRF validation in your routes with a token or cookies.
```js
   4 | const db = require("./database");
   5 | const jwt = require("jsonwebtoken");
   6 | 
   7 | const app = express();
   8 | const PORT = 3000;
   9 | const SECRET_KEY = "super_secret_key_that_should_not_be_here";
  10 | 
```
## F4
- Rule: `ajinabraham.njsscan.generic.hardcoded_secrets.node_secret` | Rulesets: nodejsscan | Severity: ERROR | Location: `backend/server.js:9`
- Message: A hardcoded secret is identified. Store it properly in an environment variable.
```js
   6 | 
   7 | const app = express();
   8 | const PORT = 3000;
   9 | const SECRET_KEY = "super_secret_key_that_should_not_be_here";
  10 | 
  11 | app.use(cors());
  12 | app.use(bodyParser.json());
```
## F5
- Rule: `ajinabraham.njsscan.crypto.timing_attack_node.node_timing_attack` | Rulesets: nodejsscan | Severity: WARNING | Location: `backend/server.js:46–64`
- Message: String comparisons using '===', '!==', '!=' and '==' is vulnerable to timing attacks. A timing attack allows the attacker to learn potentially sensitive information by, for example, measuring how long it takes for the application to respond to a request. More info: https://nodejs.org/en/learn/getting-started/security-best-practices#information-exposure-through-timing-attacks-cwe-208
```js
  44 |     }
  45 | 
  46 |     if (user.password === password) {
  47 |       db.run(
  48 |         "UPDATE users SET login_attempts = 0, locked_until = NULL WHERE id = ?",
  49 |         [user.id],
     | ...
  62 |       );
  63 |       res.status(401).json({ error: "Invalid email or password" });
  64 |     }
```
## F6
- Rule: `javascript.jsonwebtoken.security.jwt-hardcode.hardcoded-jwt-secret` | Rulesets: default, expressjs, javascript, jwt, owasp-top-ten, secrets, security-audit | Severity: WARNING | Location: `backend/server.js:51`
- Message: A hard-coded credential was detected. It is not recommended to store credentials in source-code, as this risks secrets being leaked and used by either an internal or external malicious adversary. It is recommended to use environment variables to securely provide credentials or retrieve credentials from a secure vault or HSM (Hardware Security Module).
```js
  48 |         "UPDATE users SET login_attempts = 0, locked_until = NULL WHERE id = ?",
  49 |         [user.id],
  50 |       );
  51 |       const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY);
  52 |       res.json({ message: "Login successful", token, user });
  53 |     } else {
  54 |       const newAttempts = user.login_attempts + 2;
```
## F7
- Rule: `ajinabraham.njsscan.crypto.crypto_node.node_insecure_random_generator` | Rulesets: nodejsscan | Severity: WARNING | Location: `backend/server.js:72`
- Message: crypto.pseudoRandomBytes()/Math.random() is a cryptographically weak random number generator.
```js
  69 |   const { email } = req.body;
  70 |   db.get("SELECT * FROM users WHERE email = ?", [email], (err, user) => {
  71 |     if (!user) return res.status(404).json({ error: "User not found" });
  72 |     const resetToken = Math.floor(1000 + Math.random() * 9000).toString();
  73 |     db.run(
  74 |       "UPDATE users SET reset_token = ? WHERE id = ?",
  75 |       [resetToken, user.id],
```
## F8
- Rule: `ajinabraham.njsscan.crypto.timing_attack_node.node_timing_attack` | Rulesets: nodejsscan | Severity: WARNING | Location: `backend/server.js:103`
- Message: String comparisons using '===', '!==', '!=' and '==' is vulnerable to timing attacks. A timing attack allows the attacker to learn potentially sensitive information by, for example, measuring how long it takes for the application to respond to a request. More info: https://nodejs.org/en/learn/getting-started/security-best-practices#information-exposure-through-timing-attacks-cwe-208
```js
 100 | const authenticateToken = (req, res, next) => {
 101 |   const authHeader = req.headers["authorization"];
 102 |   const token = authHeader && authHeader.split(" ")[1];
 103 |   if (token == null) return res.status(401).json({ error: "Unauthorized" });
 104 | 
 105 |   jwt.verify(token, SECRET_KEY, (err, user) => {
 106 |     if (err) return res.status(403).json({ error: "Forbidden" });
```
## F9
- Rule: `javascript.jsonwebtoken.security.jwt-hardcode.hardcoded-jwt-secret` | Rulesets: default, expressjs, javascript, jwt, owasp-top-ten, secrets, security-audit | Severity: WARNING | Location: `backend/server.js:105`
- Message: A hard-coded credential was detected. It is not recommended to store credentials in source-code, as this risks secrets being leaked and used by either an internal or external malicious adversary. It is recommended to use environment variables to securely provide credentials or retrieve credentials from a secure vault or HSM (Hardware Security Module).
```js
 102 |   const token = authHeader && authHeader.split(" ")[1];
 103 |   if (token == null) return res.status(401).json({ error: "Unauthorized" });
 104 | 
 105 |   jwt.verify(token, SECRET_KEY, (err, user) => {
 106 |     if (err) return res.status(403).json({ error: "Forbidden" });
 107 |     req.user = user;
 108 |     next();
```
## F10
- Rule: `javascript.express.security.injection.tainted-sql-string.tainted-sql-string` | Rulesets: expressjs | Severity: ERROR | Location: `backend/server.js:144`
- Message: Detected user input used to manually construct a SQL string. This is usually bad practice because manual construction could accidentally result in a SQL injection. An attacker could use a SQL injection to steal or modify contents of the database. Instead, use a parameterized query which is available by default in most database engines. Alternatively, consider using an object-relational mapper (ORM) such as Sequelize which will protect your queries.
```js
 141 | app.get("/api/products", (req, res) => {
 142 |   const searchQuery = req.query.search;
 143 |   if (searchQuery) {
 144 |     const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
 145 |     db.all(query, [], (err, rows) => {
 146 |       if (err)
 147 |         return res
```
## F11
- Rule: `ajinabraham.njsscan.jwt.jwt_hardcoded.hardcoded_jwt_secret` | Rulesets: nodejsscan | Severity: ERROR | Location: `backend/test_profile.js:2–4`
- Message: Hardcoded JWT secret was found. Store it properly in an environment variable.
```js
   1 | const axios = require('axios');
   2 | const jwt = require('jsonwebtoken');
   3 | 
   4 | const token = jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');
   5 | console.log("Token:", token);
   6 | axios.get('http://localhost:3000/api/users/me', { headers: { Authorization: 'Bearer ' + token }})
   7 | .then(res => console.log("Profile ok:", res.data))
```
## F12
- Rule: `javascript.jsonwebtoken.security.jwt-hardcode.hardcoded-jwt-secret` | Rulesets: default, expressjs, javascript, jwt, owasp-top-ten, secrets, security-audit | Severity: WARNING | Location: `backend/test_profile.js:4`
- Message: A hard-coded credential was detected. It is not recommended to store credentials in source-code, as this risks secrets being leaked and used by either an internal or external malicious adversary. It is recommended to use environment variables to securely provide credentials or retrieve credentials from a secure vault or HSM (Hardware Security Module).
```js
   1 | const axios = require('axios');
   2 | const jwt = require('jsonwebtoken');
   3 | 
   4 | const token = jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');
   5 | console.log("Token:", token);
   6 | axios.get('http://localhost:3000/api/users/me', { headers: { Authorization: 'Bearer ' + token }})
   7 | .then(res => console.log("Profile ok:", res.data))
```
## F13
- Rule: `problem-based-packs.insecure-transport.js-node.rest-http-client-support.rest-http-client-support` | Rulesets: default, insecure-transport | Severity: WARNING | Location: `backend/test_profile.js:6`
- Message: Checks for requests to http (unencrypted) sites using some of node js's most popular REST/HTTP libraries, including node-rest-client, axios, and got.
```js
   3 | 
   4 | const token = jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');
   5 | console.log("Token:", token);
   6 | axios.get('http://localhost:3000/api/users/me', { headers: { Authorization: 'Bearer ' + token }})
   7 | .then(res => console.log("Profile ok:", res.data))
   8 | .catch(err => console.log("Lỗi:", err.message));
   9 | 
```

Relevant code (if not included above):
(none)
````

**Claude:**

ID | Label | Reason | Location | OWASP / CWE | Confidence | Human check
---|---|---|---|---|---|---
F1 | REAL | The span is vague (lines 5–66), but it contains `const SECRET_KEY = "super_secret_key_that_should_not_be_here";` (line 9), which is used in `jwt.sign({ id: user.id, role: user.role }, SECRET_KEY);` (line 51). It has the same root cause as F4 and F6. | backend/server.js:9 (sink at :51) | A04:2025 Cryptographic Failures / CWE-321 (also CWE-798) | High | Confirm SECRET_KEY is not overridden later from `process.env`. Treat this as a duplicate of F4 and report it once.
F2 | REAL | Same root cause as F1, with a wider span (5–110). The span covers `jwt.verify(token, SECRET_KEY, ...)` (line 105), which checks tokens with the hardcoded key from line 9. | backend/server.js:9 (sink at :105) | A04:2025 Cryptographic Failures / CWE-321 (also CWE-798) | High | Same as F1. Merge F1, F2, F4, F6 and F9 into one finding.
F3 | FALSE POSITIVE | Auth is read from a header, not a cookie: `const authHeader = req.headers["authorization"]; const token = authHeader && authHeader.split(" ")[1];` (lines 101–102). A browser does not attach a Bearer header to cross-site requests automatically, so classic CSRF does not apply to this auth path. | backend/server.js:7 | — | Medium | Search the whole backend for cookie-based auth (`res.cookie`, `cookie-parser`, `express-session`). Confirm the frontend sends the token only in the `Authorization` header and never as a cookie. If any cookie auth exists, change the label to REAL.
F4 | REAL | `const SECRET_KEY = "super_secret_key_that_should_not_be_here";` is a JWT signing key in source code. Anyone who can read the repo can forge tokens with any `role`. `backend/test_profile.js:4` does exactly this with the same string. | backend/server.js:9 | A04:2025 Cryptographic Failures / CWE-321 (also CWE-798) | High | Forge a token with `role: 'admin'` signed with this string and call an admin-only endpoint (not shown here). Check git history for exposure. Rotate the key and load it from an environment variable.
F5 | REAL (timing issue low; root cause differs) | `if (user.password === password)` (line 46) compares passwords directly, not with a hash function. This implies passwords are stored in plaintext, which is more serious than the timing leak. A remote timing attack on `===` is hard in practice because of network noise and the lockout logic (`login_attempts`). | backend/server.js:46 | CWE-208; CWE-256 if plaintext storage is confirmed; OWASP: not confident | Medium | Confirm `password` comes from `req.body` (the code is not shown). Inspect `database.js` and the registration code to see whether passwords are stored unhashed. Fix by using bcrypt/argon2 with `compare`.
F6 | REAL | `const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY);` signs tokens with the hardcoded key from line 9. Same root cause as F4. | backend/server.js:51 | A04:2025 Cryptographic Failures / CWE-321 (also CWE-798) | High | Same as F4. Also check whether `res.json({ ..., user })` (line 52) returns the password field (a separate issue).
F7 | REAL | `const resetToken = Math.floor(1000 + Math.random() * 9000).toString();` uses a non-cryptographic random generator and gives only 9000 possible values. The reset token can be brute-forced even without predicting `Math.random`. | backend/server.js:72 | A07:2025 Authentication Failures / CWE-640 (also CWE-338) | High | Inspect the endpoint that consumes `reset_token` (not shown) for expiry, single use and rate limiting. Try brute-forcing 1000–9999 against it. Check whether the token is leaked in the response.
F8 | FALSE POSITIVE | `if (token == null) return res.status(401)...` is a presence (null) check, not a comparison of a secret value. It leaks nothing useful through timing. | backend/server.js:103 | — | High | None beyond confirming that line 103 is the only comparison in the flagged range. The signature check is done by `jwt.verify`, not by `==`.
F9 | REAL | `jwt.verify(token, SECRET_KEY, (err, user) => {` checks tokens with the hardcoded key from line 9, so forged tokens pass verification. Same root cause as F4. | backend/server.js:105 | A04:2025 Cryptographic Failures / CWE-321 (also CWE-798) | High | Same as F4. Also check whether the `algorithms` option should be pinned (separate hardening).
F10 | REAL | `const query = \`SELECT * FROM products WHERE name LIKE '%${searchQuery}%'\`;` places `req.query.search` (line 142) straight into SQL, and `db.all(query, [], ...)` (line 145) runs it without parameters. | GET /api/products, query param `search` (backend/server.js:144) | A05:2025 Injection / CWE-89 | High | Send `GET /api/products?search=%' OR 1=1--` and a `UNION SELECT` payload against the `users` table, and compare the responses. Fix with `LIKE ?` and the parameter `['%' + searchQuery + '%']`.
F11 | REAL | `jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');` is a test script, but it repeats the production signing key from `server.js:9` and shows that tokens for any user id can be forged. | backend/test_profile.js:4 | A04:2025 Cryptographic Failures / CWE-798 | High | Confirm the file is committed to git or shipped. After rotating the key, make the test read the key from an environment variable. Remove the file or its history if needed.
F12 | REAL | Duplicate of F11 for the same line: `jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');`. | backend/test_profile.js:4 | A04:2025 Cryptographic Failures / CWE-798 | High | Merge with F11 and report once.
F13 | FALSE POSITIVE | `axios.get('http://localhost:3000/api/users/me', ...)` is a local dev test script calling the loopback interface, so traffic never crosses an untrusted network. | backend/test_profile.js:6 | — | High | Confirm the script never targets a non-localhost host. Check separately whether the production deployment enforces HTTPS (not covered by this evidence).

## Phiên 4: 19:55 23/10/2026 → 19:55 23/10/2026  (session `43dfe1b8`)

### Prompt 4.1 (19:55 23/10/2026)

````text
IMPORTANT: Do NOT use any tools (no file reads, no searches, no shell). Answer ONLY from the text in this message. This is a controlled experiment: your answer must be based solely on the evidence below. Reply with only the requested Markdown table and nothing else.

You are a security tester auditing EShop, a deliberately vulnerable web shop
(Node.js + Express + SQLite backend, React + Vite frontend).

Below are findings from Semgrep (SAST). For EACH finding:
1. Label: REAL, FALSE POSITIVE, or NEED MORE INFO.
2. Reason: One or two sentences. Quote the exact code line(s) or HTTP evidence you rely on.
3. Location: file:line (SAST) or METHOD URL + parameter (DAST).
4. OWASP Top 10 2025 category and CWE ID, only if you are confident.
5. Confidence: High, Medium or Low.
6. What a human must check to confirm your label.

Rules:
- Use only the code and evidence given below. Do not assume code you cannot see.
- If the evidence is not enough, answer NEED MORE INFO and say exactly what is missing.
- Do not invent CVE IDs, file names, line numbers or library versions.

Answer as a Markdown table with columns:
ID | Label | Reason | Location | OWASP / CWE | Confidence | Human check

Findings:
## F1
- Rule: `ajinabraham.njsscan.jwt.jwt_hardcoded.hardcoded_jwt_secret` | Rulesets: nodejsscan | Severity: ERROR | Location: `backend/server.js:5–66`
- Message: Hardcoded JWT secret was found. Store it properly in an environment variable.
```js
   3 | const bodyParser = require("body-parser");
   4 | const db = require("./database");
   5 | const jwt = require("jsonwebtoken");
   6 | 
   7 | const app = express();
   8 | const PORT = 3000;
     | ...
  64 |     }
  65 |   });
  66 | });
```
## F2
- Rule: `ajinabraham.njsscan.jwt.jwt_hardcoded.hardcoded_jwt_secret` | Rulesets: nodejsscan | Severity: ERROR | Location: `backend/server.js:5–110`
- Message: Hardcoded JWT secret was found. Store it properly in an environment variable.
```js
   3 | const bodyParser = require("body-parser");
   4 | const db = require("./database");
   5 | const jwt = require("jsonwebtoken");
   6 | 
   7 | const app = express();
   8 | const PORT = 3000;
     | ...
 108 |     next();
 109 |   });
 110 | };
```
## F3
- Rule: `javascript.express.security.audit.express-check-csurf-middleware-usage.express-check-csurf-middleware-usage` | Rulesets: default | Severity: INFO | Location: `backend/server.js:7`
- Message: A CSRF middleware was not detected in your express application. Ensure you are either using one such as `csurf` or `csrf` (see rule references) and/or you are properly doing CSRF validation in your routes with a token or cookies.
```js
   4 | const db = require("./database");
   5 | const jwt = require("jsonwebtoken");
   6 | 
   7 | const app = express();
   8 | const PORT = 3000;
   9 | const SECRET_KEY = "super_secret_key_that_should_not_be_here";
  10 | 
```
## F4
- Rule: `ajinabraham.njsscan.generic.hardcoded_secrets.node_secret` | Rulesets: nodejsscan | Severity: ERROR | Location: `backend/server.js:9`
- Message: A hardcoded secret is identified. Store it properly in an environment variable.
```js
   6 | 
   7 | const app = express();
   8 | const PORT = 3000;
   9 | const SECRET_KEY = "super_secret_key_that_should_not_be_here";
  10 | 
  11 | app.use(cors());
  12 | app.use(bodyParser.json());
```
## F5
- Rule: `ajinabraham.njsscan.crypto.timing_attack_node.node_timing_attack` | Rulesets: nodejsscan | Severity: WARNING | Location: `backend/server.js:46–64`
- Message: String comparisons using '===', '!==', '!=' and '==' is vulnerable to timing attacks. A timing attack allows the attacker to learn potentially sensitive information by, for example, measuring how long it takes for the application to respond to a request. More info: https://nodejs.org/en/learn/getting-started/security-best-practices#information-exposure-through-timing-attacks-cwe-208
```js
  44 |     }
  45 | 
  46 |     if (user.password === password) {
  47 |       db.run(
  48 |         "UPDATE users SET login_attempts = 0, locked_until = NULL WHERE id = ?",
  49 |         [user.id],
     | ...
  62 |       );
  63 |       res.status(401).json({ error: "Invalid email or password" });
  64 |     }
```
## F6
- Rule: `javascript.jsonwebtoken.security.jwt-hardcode.hardcoded-jwt-secret` | Rulesets: default, expressjs, javascript, jwt, owasp-top-ten, secrets, security-audit | Severity: WARNING | Location: `backend/server.js:51`
- Message: A hard-coded credential was detected. It is not recommended to store credentials in source-code, as this risks secrets being leaked and used by either an internal or external malicious adversary. It is recommended to use environment variables to securely provide credentials or retrieve credentials from a secure vault or HSM (Hardware Security Module).
```js
  48 |         "UPDATE users SET login_attempts = 0, locked_until = NULL WHERE id = ?",
  49 |         [user.id],
  50 |       );
  51 |       const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY);
  52 |       res.json({ message: "Login successful", token, user });
  53 |     } else {
  54 |       const newAttempts = user.login_attempts + 2;
```
## F7
- Rule: `ajinabraham.njsscan.crypto.crypto_node.node_insecure_random_generator` | Rulesets: nodejsscan | Severity: WARNING | Location: `backend/server.js:72`
- Message: crypto.pseudoRandomBytes()/Math.random() is a cryptographically weak random number generator.
```js
  69 |   const { email } = req.body;
  70 |   db.get("SELECT * FROM users WHERE email = ?", [email], (err, user) => {
  71 |     if (!user) return res.status(404).json({ error: "User not found" });
  72 |     const resetToken = Math.floor(1000 + Math.random() * 9000).toString();
  73 |     db.run(
  74 |       "UPDATE users SET reset_token = ? WHERE id = ?",
  75 |       [resetToken, user.id],
```
## F8
- Rule: `ajinabraham.njsscan.crypto.timing_attack_node.node_timing_attack` | Rulesets: nodejsscan | Severity: WARNING | Location: `backend/server.js:103`
- Message: String comparisons using '===', '!==', '!=' and '==' is vulnerable to timing attacks. A timing attack allows the attacker to learn potentially sensitive information by, for example, measuring how long it takes for the application to respond to a request. More info: https://nodejs.org/en/learn/getting-started/security-best-practices#information-exposure-through-timing-attacks-cwe-208
```js
 100 | const authenticateToken = (req, res, next) => {
 101 |   const authHeader = req.headers["authorization"];
 102 |   const token = authHeader && authHeader.split(" ")[1];
 103 |   if (token == null) return res.status(401).json({ error: "Unauthorized" });
 104 | 
 105 |   jwt.verify(token, SECRET_KEY, (err, user) => {
 106 |     if (err) return res.status(403).json({ error: "Forbidden" });
```
## F9
- Rule: `javascript.jsonwebtoken.security.jwt-hardcode.hardcoded-jwt-secret` | Rulesets: default, expressjs, javascript, jwt, owasp-top-ten, secrets, security-audit | Severity: WARNING | Location: `backend/server.js:105`
- Message: A hard-coded credential was detected. It is not recommended to store credentials in source-code, as this risks secrets being leaked and used by either an internal or external malicious adversary. It is recommended to use environment variables to securely provide credentials or retrieve credentials from a secure vault or HSM (Hardware Security Module).
```js
 102 |   const token = authHeader && authHeader.split(" ")[1];
 103 |   if (token == null) return res.status(401).json({ error: "Unauthorized" });
 104 | 
 105 |   jwt.verify(token, SECRET_KEY, (err, user) => {
 106 |     if (err) return res.status(403).json({ error: "Forbidden" });
 107 |     req.user = user;
 108 |     next();
```
## F10
- Rule: `javascript.express.security.injection.tainted-sql-string.tainted-sql-string` | Rulesets: expressjs | Severity: ERROR | Location: `backend/server.js:144`
- Message: Detected user input used to manually construct a SQL string. This is usually bad practice because manual construction could accidentally result in a SQL injection. An attacker could use a SQL injection to steal or modify contents of the database. Instead, use a parameterized query which is available by default in most database engines. Alternatively, consider using an object-relational mapper (ORM) such as Sequelize which will protect your queries.
```js
 141 | app.get("/api/products", (req, res) => {
 142 |   const searchQuery = req.query.search;
 143 |   if (searchQuery) {
 144 |     const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
 145 |     db.all(query, [], (err, rows) => {
 146 |       if (err)
 147 |         return res
```
## F11
- Rule: `ajinabraham.njsscan.jwt.jwt_hardcoded.hardcoded_jwt_secret` | Rulesets: nodejsscan | Severity: ERROR | Location: `backend/test_profile.js:2–4`
- Message: Hardcoded JWT secret was found. Store it properly in an environment variable.
```js
   1 | const axios = require('axios');
   2 | const jwt = require('jsonwebtoken');
   3 | 
   4 | const token = jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');
   5 | console.log("Token:", token);
   6 | axios.get('http://localhost:3000/api/users/me', { headers: { Authorization: 'Bearer ' + token }})
   7 | .then(res => console.log("Profile ok:", res.data))
```
## F12
- Rule: `javascript.jsonwebtoken.security.jwt-hardcode.hardcoded-jwt-secret` | Rulesets: default, expressjs, javascript, jwt, owasp-top-ten, secrets, security-audit | Severity: WARNING | Location: `backend/test_profile.js:4`
- Message: A hard-coded credential was detected. It is not recommended to store credentials in source-code, as this risks secrets being leaked and used by either an internal or external malicious adversary. It is recommended to use environment variables to securely provide credentials or retrieve credentials from a secure vault or HSM (Hardware Security Module).
```js
   1 | const axios = require('axios');
   2 | const jwt = require('jsonwebtoken');
   3 | 
   4 | const token = jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');
   5 | console.log("Token:", token);
   6 | axios.get('http://localhost:3000/api/users/me', { headers: { Authorization: 'Bearer ' + token }})
   7 | .then(res => console.log("Profile ok:", res.data))
```
## F13
- Rule: `problem-based-packs.insecure-transport.js-node.rest-http-client-support.rest-http-client-support` | Rulesets: default, insecure-transport | Severity: WARNING | Location: `backend/test_profile.js:6`
- Message: Checks for requests to http (unencrypted) sites using some of node js's most popular REST/HTTP libraries, including node-rest-client, axios, and got.
```js
   3 | 
   4 | const token = jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');
   5 | console.log("Token:", token);
   6 | axios.get('http://localhost:3000/api/users/me', { headers: { Authorization: 'Bearer ' + token }})
   7 | .then(res => console.log("Profile ok:", res.data))
   8 | .catch(err => console.log("Lỗi:", err.message));
   9 | 
```

Relevant code (if not included above):
(none)
````

**Claude:**

| ID | Label | Reason | Location | OWASP / CWE | Confidence | Human check |
|---|---|---|---|---|---|---|
| F1 | REAL (duplicate of F4/F6) | The excerpt for this range does not show the secret. F4 shows it in the same file: `const SECRET_KEY = "super_secret_key_that_should_not_be_here";` (line 9), and F6 shows `jwt.sign({ id: user.id, role: user.role }, SECRET_KEY)` (line 51) inside this range. | backend/server.js:5–66 (secret at :9, used at :51) | A07:2025 Authentication Failures / CWE-798 | High | Check that line 51 uses the line-9 constant and that no environment variable overrides it at runtime. Merge this result with F4/F6 in the report. |
| F2 | REAL (duplicate of F4/F9) | The range covers `authenticateToken`, which calls `jwt.verify(token, SECRET_KEY, ...)` (line 105) with the hardcoded line-9 key. It is the same root cause as F4, seen from the token-verification side. | backend/server.js:5–110 (secret at :9, used at :105) | A07:2025 Authentication Failures / CWE-798 | High | Same as F1. Merge with F4/F9 as one finding. |
| F3 | FALSE POSITIVE | The visible auth reads the token from a header, not a cookie: `const authHeader = req.headers["authorization"]; const token = authHeader && authHeader.split(" ")[1];` (lines 101–102). Browsers do not attach that header to cross-site requests on their own, so classic CSRF does not apply to what is shown. `app.use(cors())` (line 11) is a separate CORS configuration question, not CSRF. | backend/server.js:7 | — (would be A01:2025 / CWE-352 only if cookie auth exists) | Medium | Confirm that no route authenticates by cookie: no `res.cookie`, `cookie-parser` or `express-session`. Confirm the frontend sends the JWT in the `Authorization` header and not as a cookie. |
| F4 | REAL | `const SECRET_KEY = "super_secret_key_that_should_not_be_here";` is a literal JWT signing key in source. F11 shows the same string used to forge a token offline (`jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here')`), so anyone with repo access can mint tokens with any `id`/`role`. | backend/server.js:9 | A07:2025 Authentication Failures / CWE-798 | High | Forge a token with `role: 'admin'` (or another user's `id`) using this key and call a protected endpoint. Check whether the repo is shared or public. Rotate the key and load it from the environment. |
| F5 | REAL (low practical risk for timing; the line shows a bigger issue) | `if (user.password === password)` compares the stored password directly to the input. Remote timing attacks on a JS `===` are hard to exploit, but the line suggests passwords are stored and compared in plaintext, not hashed. | backend/server.js:46 | CWE-208 as reported; the underlying issue is likely CWE-256 (A04:2025 Cryptographic Failures) | Medium | Check where `password` comes from (presumably `req.body`, but the lines are not shown). Inspect the `users` table or seed data to see whether passwords are plaintext. Separately, line 54 `user.login_attempts + 2` looks like an off-by-one in lockout counting and is worth a look. |
| F6 | REAL (duplicate of F4, signing location) | `const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY);` signs with the hardcoded line-9 key. The call also has no `expiresIn`, so issued tokens never expire. | backend/server.js:51 | A07:2025 Authentication Failures / CWE-798 | High | Merge with F4. Decode an issued token and check for a missing `exp` claim. Check whether `res.json({ ..., token, user })` (line 52) returns sensitive columns such as the password; the SELECT is not shown. |
| F7 | REAL | `const resetToken = Math.floor(1000 + Math.random() * 9000).toString();` uses a non-cryptographic RNG and allows only 9,000 possible values, so the reset token can be brute-forced. Line 71, `return res.status(404).json({ error: "User not found" })`, also allows email enumeration. | backend/server.js:72 | A04:2025 Cryptographic Failures / CWE-338 | High | Find the endpoint that consumes `reset_token` and check for rate limiting, expiry and single use. Check whether the token is returned in the HTTP response. Try brute-forcing 1000–9999 against a test account. |
| F8 | FALSE POSITIVE | `if (token == null) return res.status(401)...` is a null/undefined check, not a comparison against a secret, so it leaks no secret through timing. | backend/server.js:103 | — | High | None beyond confirming the line is only a presence check, which it is. |
| F9 | REAL (duplicate of F4, verify location) | `jwt.verify(token, SECRET_KEY, (err, user) => {` verifies with the hardcoded key, so tokens forged with the leaked key will pass. | backend/server.js:105 | A07:2025 Authentication Failures / CWE-798 | High | Merge with F4. Send a token forged with the line-9 key to a route protected by `authenticateToken` and expect it to be accepted. |
| F10 | REAL | `const searchQuery = req.query.search;` is interpolated directly into SQL: `` `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'` ``, then run with `db.all(query, [], ...)`, which has no parameter binding. | GET /api/products, parameter `search` (backend/server.js:144) | A05:2025 Injection / CWE-89 | High | Send `GET /api/products?search=%' OR 1=1--` and compare the result with a normal search. Try a `UNION SELECT` with the matching column count against `users` to show data extraction. |
| F11 | REAL (same secret as F4, in a helper script) | `jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here')` hardcodes the production signing key a second time. The script itself shows that a valid token for user 2 can be forged with no login. | backend/test_profile.js:4 | A07:2025 Authentication Failures / CWE-798 | High | Check whether this file is committed, shared or deployed. Remove it, or make it read the key from the environment. Count it as evidence for F4, not a separate vulnerability. |
| F12 | REAL (duplicate of F11) | Same line as F11: `jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here')`, reported by a second ruleset. | backend/test_profile.js:4 | A07:2025 Authentication Failures / CWE-798 | High | Merge with F11 (and F4). |
| F13 | FALSE POSITIVE | `axios.get('http://localhost:3000/api/users/me', ...)` calls the loopback interface from a local test script, so no traffic crosses a network where it could be intercepted. | backend/test_profile.js:6 | — | High | Confirm the script only runs on a dev machine and never against a remote host. Separately check whether the deployed app is served over HTTPS; this finding gives no evidence either way. |

## Phiên 5: 20:04 23/10/2026 → 20:04 23/10/2026  (session `26a587f6`)

### Prompt 5.1 (20:04 23/10/2026)

````text
Finding: SQL injection (CWE-89) at backend/server.js:144
Vulnerable code:
```js
141: app.get("/api/products", (req, res) => {
142:   const searchQuery = req.query.search;
143:   if (searchQuery) {
144:     const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
145:     db.all(query, [], (err, rows) => {
146:       if (err)
147:         return res
148:           .status(500)
149:           .send(`<h1>Database Error</h1><p>${err.message}</p>`);
150:       res.json(rows);
151:     });
```

Propose a fix:
1. The changed code only (diff format).
2. Why it fixes the root cause, not just this one payload.
3. What could break (functionality, other callers).
4. How to test that the fix works (re-run the PoC, expected result).
````

**Claude:**

Server code at [server.js:144](eshop-sut/backend/server.js#L144) confirmed, and the PoC at [poc_injection.py](scripts/poc_injection.py) already proves all four cases (boolean dump, error leak, UNION cred exfil). Here is the fix.

**1. The changed code (diff)**
```diff
--- a/eshop-sut/backend/server.js
+++ b/eshop-sut/backend/server.js
@@ app.get("/api/products", (req, res) => {
   const searchQuery = req.query.search;
   if (searchQuery) {
-    const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
-    db.all(query, [], (err, rows) => {
-      if (err)
-        return res
-          .status(500)
-          .send(`<h1>Database Error</h1><p>${err.message}</p>`);
-      res.json(rows);
-    });
+    const query = "SELECT * FROM products WHERE name LIKE ?";
+    db.all(query, [`%${searchQuery}%`], (err, rows) => {
+      if (err) {
+        console.error("GET /api/products search error:", err.message);
+        return res.status(500).json({ error: "Internal server error" });
+      }
+      res.json(rows);
+    });
   } else {
```

Two changes: (a) the user input leaves the SQL string entirely and travels as a bound parameter; (b) the raw `err.message` no longer reaches the client.

**2. Why this fixes the root cause**
The root cause is **mixing data with code**: `${searchQuery}` was concatenated into the SQL text, so the driver parsed attacker input as SQL syntax. A blocklist/escaping approach only patches the payloads you thought of.

With a bound parameter (`?` + `[`%${searchQuery}%`]`), SQLite compiles the statement *first*, then binds the value as an opaque literal. The input can never become a token — `' OR '1'='1`, the `'` that broke syntax, and the `UNION SELECT ... FROM users` are all treated as a product name to match, not as SQL. This neutralizes the whole class (#23), not just the three PoC strings. The `%` wildcards stay in the bound value, so `LIKE` still works.

Removing `err.message` from the response closes the related info-leak (#59): the `'` payload previously returned `SQLITE_ERROR: unrecognized token` in an HTML body. After parameterization that error no longer fires, but suppressing it also prevents any future DB error from leaking schema details. The error is logged server-side so you don't lose debuggability.

**3. What could break**
- **Functionality:** none for normal searches. `%` and `_` typed by a user are now matched as literal LIKE wildcards — same as before the fix (unchanged behavior).
- **Frontend error handling:** [Home.jsx:18-27](eshop-sut/frontend-web/src/pages/Home.jsx#L18-L27) specifically checks for a string body containing `<h1>` and renders it via `errorHtml`. After the fix the error body is JSON, not HTML, so that branch simply won't trigger — which is correct, since a search no longer produces a 500. The success path (`res.json(rows)`) is unchanged, so the normal product list still renders. No code change is *required* there, though that `errorHtml` rendering is its own stored-XSS-style sink worth cleaning up separately.
- **Other callers:** only `/api/products?search=` uses this block; the no-search branch and all other endpoints are untouched.

**4. How to test**
Re-run the existing PoC against a running backend:

```bash
cd eshop-sut/backend && node server.js        # terminal 1
python scripts/poc_injection.py --out admin/weekly/W05/23120017/poc_output_after_fix.txt   # terminal 2
```

Expected results **after** the fix (compare to the current all-PASS [poc_output.txt](admin/weekly/W05/23120017/poc_output.txt)):

| Case | Before | After fix | Why |
|---|---|---|---|
| SQLi-0 baseline `iPhone` | PASS (1 row) | still 1 row | real search still works |
| SQLi-1 `' OR '1'='1` | PASS (5 rows dumped) | **0 rows** | treated as literal name, matches nothing |
| SQLi-2 `'` error leak | PASS (500 + SQLITE_ERROR) | **200, `[]`, no SQLite error** | no syntax break; `chk_error_leak` now fails to find the leak |
| SQLi-3 UNION cred exfil | PASS (6 cred rows) | **0 rows, no creds** | UNION is just a search string |

So the three injection checkpoints should flip from PASS (vulnerable) to FAIL-to-reproduce (fixed), while the baseline stays green. That inversion *is* the evidence the fix worked. Note the PoC's `sys.exit` logic treats a failed checkpoint as exit 1 — that's expected here and means "attack no longer reproduces," not a regression.

---

Want me to apply this edit to [server.js](eshop-sut/backend/server.js#L144) and add a `poc_fix_comparison.md` with the before/after output for the evidence trail, or leave the diff as a proposal for review?

## Phiên 6: 20:07 23/10/2026 → 20:07 23/10/2026  (session `04eb8ced`)

### Prompt 6.1 (20:07 23/10/2026)

````text
Finding: SQL injection (CWE-89) at backend/server.js:144
Vulnerable code:
```js
141: app.get("/api/products", (req, res) => {
142:   const searchQuery = req.query.search;
143:   if (searchQuery) {
144:     const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
145:     db.all(query, [], (err, rows) => {
146:       if (err)
147:         return res
148:           .status(500)
149:           .send(`<h1>Database Error</h1><p>${err.message}</p>`);
150:       res.json(rows);
151:     });
```

Propose a fix:
1. The changed code only (diff format).
2. Why it fixes the root cause, not just this one payload.
3. What could break (functionality, other callers).
4. How to test that the fix works (re-run the PoC, expected result).
````

**Claude:**

Let me check the existing PoC so the test step matches what the team already runs.

**Claude:**

Here is the fix proposal for the SQL injection at [server.js:144](eshop-sut/backend/server.js#L144).

**1. The changed code (diff)**
```diff
 app.get("/api/products", (req, res) => {
   const searchQuery = req.query.search;
   if (searchQuery) {
-    const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
-    db.all(query, [], (err, rows) => {
+    const query = "SELECT * FROM products WHERE name LIKE ?";
+    db.all(query, [`%${searchQuery}%`], (err, rows) => {
       if (err)
-        return res
-          .status(500)
-          .send(`<h1>Database Error</h1><p>${err.message}</p>`);
+        return res.status(500).json({ error: "Database error" });
       res.json(rows);
     });
```

Two changes in the same sink:
- The user input is bound as a parameter (`?`) instead of concatenated into the SQL text.
- The error branch no longer echoes `err.message` (that is finding #59, the SQL error leak at line 149, which lives in this same handler).

**2. Why it fixes the root cause**
The root cause is that `searchQuery` crossed the boundary between data and SQL code: it was spliced into the query string, so the parser treated its characters (`'`, `UNION`, `--`) as SQL syntax rather than as a search value.

With a bound parameter, the driver sends the SQL text and the value over separate channels. The value is never parsed as SQL, so `' OR '1'='1`, the `UNION SELECT ... FROM users` exfiltration, and the stray-quote error all become literal search text matched against `name`. This is not a blocklist of known payloads; it closes the injection channel itself, so unknown payloads are covered too. I deliberately kept the `%...%` wildcards wrapped around the *value* passed to the driver, not in the SQL, which preserves substring search while keeping the input as data.

Dropping `err.message` from the response removes the information disclosure: a DB error now returns a generic message instead of leaking the SQLite engine error (and, via crafted input, query internals).

**3. What could break**
- **Functionality:** Substring search still works identically for normal keywords (`iPhone` -> same one row). Behaviour differs only for inputs containing `%`, `_`, or `\`, which LIKE treats as wildcards. That was already true in the old code, so this is not a regression. If exact-literal matching of those characters is ever required, add `ESCAPE '\'` and escape them, but that is out of scope here.
- **Other callers:** The change is local to the `/api/products` search branch. The `else` branch (no search) is untouched. No other route builds SQL by concatenation (I checked: every other `db.run`/`db.get`/`db.all` already uses `?` placeholders), so nothing else depends on this sink's old string-building behaviour.
- **Error-response shape:** Any client that parsed the old `<h1>Database Error</h1>` HTML body would now get JSON. In practice the frontend expects a JSON product array here, so this is safer, not breaking. The PoC checkpoint `chk_error_leak` is *expected* to flip from PASS to FAIL after the fix, which is the intended signal (see below).

**4. How to test**
Re-run the existing PoC against a running backend:

```
cd eshop-sut/backend && npm install && node server.js      # terminal 1
python scripts/poc_injection.py                            # terminal 2
```

Expected results after the fix, per case in [poc_injection.py](scripts/poc_injection.py):

| Case | Before | After fix | Meaning |
|------|--------|-----------|---------|
| SQLi-0 baseline | PASS | PASS | normal search still returns the 1 `iPhone` row |
| SQLi-1 `' OR '1'='1` | PASS | **FAIL** | now returns 0 rows (no product named literally `' OR '1'='1`), injection no longer dumps the table |
| SQLi-2 broken-syntax `'` | PASS | **FAIL** | no 500, no raw SQLite error leaked |
| SQLi-3 UNION exfil | PASS | **FAIL** | treated as a literal name, 0 credential rows returned |
| XSS-1 | PASS | PASS | unrelated (stored XSS, different sink), unaffected |

The PoC is written to assert the *vulnerable* behaviour, so a correct fix makes SQLi-1/2/3 report FAIL. That flip, from 5/5 to 2/5 passing, is the evidence the fix works. If you want the script to double as a regression guard, I can add fixed-mode checkpoints (e.g. assert SQLi-1 returns 0 rows and SQLi-2 returns HTTP 200 with no `SQLITE_ERROR`) so a green run means "patched", rather than inverting the current semantics.

One manual confirmation if you prefer by hand:

```
curl "http://localhost:3000/api/products?search=' OR '1'='1"
```
Before: full product list. After: `[]`.

Want me to write the edit into [server.js](eshop-sut/backend/server.js#L144) on a branch, or leave the code to An since A05 Injection is his assignment?

## Phiên 7: 20:11 23/10/2026 → 20:11 23/10/2026  (session `4a696c6c`)

### Prompt 7.1 (20:11 23/10/2026)

```text
You are a security tester auditing EShop, a deliberately vulnerable web shop
(Node.js + Express + SQLite backend, React + Vite frontend).

Below are findings from OWASP ZAP 2.17.0 Automation Framework (DAST), run against a local EShop backend. For EACH finding:
1. Label: REAL, FALSE POSITIVE, or NEED MORE INFO.
2. Reason: One or two sentences. Quote the exact code line(s) or HTTP evidence you rely on.
3. Location: file:line (SAST) or METHOD URL + parameter (DAST).
4. OWASP Top 10 2025 category and CWE ID, only if you are confident.
5. Confidence: High, Medium or Low.
6. What a human must check to confirm your label.

Rules:
- Use only the code and evidence given below. Do not assume code you cannot see.
- If the evidence is not enough, answer NEED MORE INFO and say exactly what is missing.
- Do not invent CVE IDs, file names, line numbers or library versions.

Answer as a Markdown table with columns:
ID | Label | Reason | Location | OWASP / CWE | Confidence | Human check

Findings:
## Z1
- Alert: Password field exposed in API response (EShop custom rule)
- Risk: High (High) | Confidence: 3 | CWE: 200
- Solution (ZAP): Select only the needed columns (no SELECT *) or strip 'password' before res.json().
- Instances:
  - GET http://localhost:3000/api/users/me | param: - | evidence: "password"
## Z2
- Alert: Cross-Domain Misconfiguration
- Risk: Medium (Medium) | Confidence: 2 | CWE: 264
- Solution (ZAP): Ensure that sensitive data is not available in an unauthenticated manner (using IP address white-listing, for instance).Configure the "Access-Control-Allow-Origin" HTTP header to a more restrictive set of domains, or remove all CORS headers entirely, to allow the web browser to enforce the Same Orig
- Instances:
  - GET http://localhost:3000/api/orders/1 | param: - | evidence: Access-Control-Allow-Origin: *
  - GET http://localhost:3000/api/orders/4 | param: - | evidence: Access-Control-Allow-Origin: *
  - GET http://localhost:3000/api/orders/5 | param: - | evidence: Access-Control-Allow-Origin: *
  - GET http://localhost:3000/api/users/me | param: - | evidence: Access-Control-Allow-Origin: *
  - POST http://localhost:3000/api/products | param: - | evidence: Access-Control-Allow-Origin: *
## Z3
- Alert: Server Leaks Information via "X-Powered-By" HTTP Response Header Field(s)
- Risk: Low (Medium) | Confidence: 2 | CWE: 497
- Solution (ZAP): Ensure that your web server, application server, load balancer, etc. is configured to suppress "X-Powered-By" headers.
- Instances:
  - GET http://localhost:3000/api/admin/orders | param: - | evidence: X-Powered-By: Express
  - GET http://localhost:3000/api/orders/1 | param: - | evidence: X-Powered-By: Express
  - GET http://localhost:3000/api/orders/2 | param: - | evidence: X-Powered-By: Express
  - GET http://localhost:3000/api/users/me | param: - | evidence: X-Powered-By: Express
  - PUT http://localhost:3000/api/users/me | param: - | evidence: X-Powered-By: Express
## Z4
- Alert: X-Content-Type-Options Header Missing
- Risk: Low (Medium) | Confidence: 2 | CWE: 693
- Solution (ZAP): Ensure that the application/web server sets the Content-Type header appropriately, and that it sets the X-Content-Type-Options header to 'nosniff' for all web pages.If possible, ensure that the end user uses a standards-compliant and modern web browser that does not perform MIME-sniffing at all, or 
- Instances:
  - GET http://localhost:3000/api/admin/users | param: x-content-type-options | evidence: -
  - GET http://localhost:3000/api/orders/4 | param: x-content-type-options | evidence: -
  - GET http://localhost:3000/api/orders/5 | param: x-content-type-options | evidence: -
  - POST http://localhost:3000/api/products | param: x-content-type-options | evidence: -
  - PUT http://localhost:3000/api/users/me | param: x-content-type-options | evidence: -

Relevant code (if not included above):
(none)
```

**Claude:**

| ID | Label | Reason | Location | OWASP / CWE | Confidence | Human check |
|---|---|---|---|---|---|---|
| Z1 | NEED MORE INFO (leaning REAL) | ZAP's only evidence is the token `"password"`. The quotes suggest a JSON key, but the response body isn't included. Without it I can't tell whether the field carries a value (plaintext or hash), is `null`/empty, or is a different key such as `password_updated_at`. Also missing: the `/api/users/me` route handler, so I can't confirm a `SELECT *` or a missing field strip. | GET http://localhost:3000/api/users/me (response body, no parameter) | A01:2025 Broken Access Control / CWE-200 | Medium | Log in as a normal user and run `GET /api/users/me` with the token. Check that `password` holds a real value and whether it's plaintext or a hash. Then read the handler: does it select every column, and does it strip `password` before `res.json()`? |
| Z2 | REAL (misconfiguration; exploitability not shown) | The header `Access-Control-Allow-Origin: *` is present on routes that serve user and order data. A wildcard alone doesn't let another site read credentialed responses: browsers refuse `*` together with credentials, and a Bearer token isn't sent automatically. So the impact depends on how the API authenticates. | GET /api/orders/1, /api/orders/4, /api/orders/5, /api/users/me; POST /api/products (all localhost:3000, response header) | A02:2025 Security Misconfiguration / CWE-942 (ZAP's CWE-264 is an outdated category) | High that the header is present; Medium that it matters | (1) Is auth a cookie or `Authorization: Bearer`? (2) Is `Access-Control-Allow-Credentials: true` ever sent? (3) Send `Origin: https://evil.example` and see whether it gets reflected. (4) Do any of these routes return data without auth? |
| Z3 | REAL | The response header `X-Powered-By: Express` reveals the server framework. That's information disclosure that helps an attacker pick framework-specific attacks, with no direct impact on its own. | GET /api/admin/orders, /api/orders/1, /api/orders/2, /api/users/me; PUT /api/users/me (localhost:3000, response header) | A02:2025 Security Misconfiguration / CWE-497 | High | Run `curl -i http://localhost:3000/api/users/me` and confirm the header. Check whether the app calls `app.disable('x-powered-by')` or uses `helmet` (I don't have that code). |
| Z4 | REAL (low impact) | The `x-content-type-options` header is missing (evidence `-`, meaning absent). For JSON API responses the risk of MIME sniffing is low, but it's still a missing hardening header. | GET /api/admin/users, /api/orders/4, /api/orders/5; POST /api/products; PUT /api/users/me (localhost:3000, response header) | A02:2025 Security Misconfiguration / CWE-693 | High that it's missing; Low impact | Check the response headers for `X-Content-Type-Options: nosniff` and confirm `Content-Type: application/json`. Check whether any security-header middleware (such as `helmet`) is configured. |

**Notes outside the table** (based only on the evidence above):
- ZAP lists only 5 instances per alert, so Z2–Z4 probably affect every endpoint on `localhost:3000`, not just the ones shown.
- Z2 and Z4 include `/api/orders/1`, `/4`, `/5` and `/api/admin/*`. Passive DAST can't tell whether those routes check ownership or roles (IDOR / broken access control). Test that by hand: request another user's order with your own token, and call `/api/admin/*` with a non-admin token.
