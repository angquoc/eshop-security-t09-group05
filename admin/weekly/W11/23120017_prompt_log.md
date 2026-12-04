# Prompt Log — Trần Thanh An (23120017) — Tuần W11

Nguyên văn phiên làm việc với Claude Code (giờ VN), **trích thẳng từ log JSONL của phiên** (`~/.claude/projects/<project>/<session-id>.jsonl`) bằng script. Chỉ gồm prompt THẬT do SV gõ + phần trả lời dạng text của Claude; đã bỏ message hệ thống, thông báo tác vụ nền, marker ngắt, ngữ cảnh IDE và nội dung tool.

## Prompt 1 — 14:53 28/11/2026

```text
giờ ta sẽ sửa slide phần của mình. Cho tôi biết những slide nội dung của mình là trang nào
```

**Claude:**

Phần của An nằm ở **slide 16–36 của deck dự phòng** (21 slide, chương "Lỗ hổng 1: Injection"), cộng thêm **slide 78 (A10)**. Số slide góp ý của thầy khớp với deck dự phòng: slide 19 là slide có dòng nhắc paper, slide 22 và 23 là hai slide thầy hỏi hôm qua. Vì vậy mình đánh số theo deck này.

## Slide nội dung của An

| Deck dự phòng (91) | Deck chính (84) | Tiêu đề | Góp ý của thầy |
| --- | --- | --- | --- |
| 16 | 9 | Bìa chương: Injection | |
| **17** | 10 | Injection là gì? | Tách XSS lưu trữ và XSS phản chiếu; thêm ví dụ, đánh dấu ví dụ lấy từ bên ngoài; nêu định nghĩa lỗi |
| 18 | 11 | Dấu hiệu của Injection nằm ở đâu? | |
| **19** | 12 | Công cụ tìm Injection cần có đặc điểm gì? | Ghi tên viết tắt của paper sao cho người đọc biết paper nói về gì (slide này còn lỗi "slide 69 và 71") |
| 20 | 13 | Chọn công cụ tìm Injection cho EShop | |
| 21 | 14 | Điểm bắt đầu tìm Injection | |
| **22** | 15 | Từ 40 chỗ tới những chỗ cần xem | Làm rõ vì sao còn 6 chỗ |
| **23** | 16 | Viết thế nào thì an toàn? | "Từ khóa" đổi thành "từ khóa tìm kiếm" |
| 24 | 17 | Semgrep so từng đoạn code với các mẫu nguy hiểm | |
| 25 | 18 | Cài Semgrep bằng Docker | |
| 26 | 19 | Quét EShop bằng bộ rule OWASP có sẵn | |
| **27** | 20 | Vì sao bộ rule OWASP không thấy lỗi ở dòng 144? | Nói rõ dòng 144 là lỗi gì; thêm screenshot |
| 28 | 21 | Tự viết rule | Liên quan 2 slide cần thêm mới (xem dưới) |
| 29 | 22 | Output của Semgrep | |
| **30** | 23 | Rule cũng cần được kiểm thử | Giải thích nhãn `ruleid` / `ok` là gì, rule được test thế nào |
| 31 | 24 | Xác nhận bằng PoC | |
| 32 | 25 | Một dấu nháy biến ô tìm kiếm thành cửa vào database | |
| 33 | 26 | XSS | |
| 34 | 27 | Tách dữ liệu ra khỏi câu lệnh | |
| 35 | 28 | Khi nào Semgrep khiến ta hiểu sai | |
| 36 | 29 | Best practice khi dùng Semgrep | |
| 78 | 71 | A10: Khi app xử lý lỗi sai cách | Áp dụng góp ý chung: nêu định nghĩa, thêm hình |

**2 slide cần thêm mới**, nên đặt quanh slide 28:
- Cách viết rule; nếu dùng rule có sẵn thì lấy từ đâu (Semgrep Registry).
- Hướng dẫn tùy chỉnh (customize) rule.

**Góp ý chung, áp dụng cho cả chương:**
- Slide khó hiểu và trình bày lộn thứ tự.
- Mỗi lỗi phải nêu định nghĩa.
- Quy trình bị ngược: phải bắt đầu từ việc tester cần output như thế nào.
- Thêm hình chụp, bớt chữ.

## Slide có liên quan nhưng không thuộc phần An
- **Slide 10 và 12** (phần lý thuyết chung) dùng dữ liệu Semgrep của An: dòng 144 và lệnh cài. Nếu An đổi số liệu thì phải sửa theo.
- **Slide 87 và 89** (tài liệu tham khảo bài báo) có paper [P1] và [P10] của Injection. Nếu đổi tên viết tắt paper ở slide 19 thì sửa cho khớp ở đây.

## Lưu ý trước khi sửa
- `main` trên GitHub đã có commit mới, gồm việc sửa slide (PR #42 của Hương và bản xuất lại PPTX). Máy An vẫn đang ở nhánh `an/w10` với bản slide cũ.
- Trước khi sửa cần tạo nhánh mới từ `main` mới nhất, ví dụ `an/slides-injection`, để không đè lên thay đổi của người khác.
- Deck dự phòng và deck chính là 2 file riêng. Cần chốt với Ngọc là sửa cả hai hay chỉ sửa deck dự phòng.

Nếu An đồng ý, bước tiếp theo mình sẽ lập kế hoạch sửa từng slide theo thứ tự mới mà thầy gợi ý: định nghĩa lỗi → tester cần output gì → chọn công cụ → viết và test rule → kết quả.

## Prompt 2 — 14:58 28/11/2026

```text
đầu tiên tạo nhanh mới để bắt đầu sửa slide
```

**Claude:**

Mình đã tạo nhánh **`an/slides-injection`** từ `main` mới nhất (commit `9e295c3`) và chuyển sang nhánh này. Thư mục làm việc sạch, chưa sửa gì.

- Hai thay đổi còn dở hôm qua (timeline bỏ câu giao tiếp và prompt log cập nhật) An đã tự commit và push lên `an/w10`, và **PR #44 đã được merge**. Vì vậy không còn gì phải cất tạm.
- Nhánh mới đã có các sửa slide gần nhất của nhóm, trong đó có PR #42 của Hương.

Bước tiếp theo, mình đề xuất lập kế hoạch sửa 21 slide Injection theo các góp ý của thầy. Khi lập kế hoạch, An cần chốt với Ngọc: sửa cả deck chính lẫn deck dự phòng hay chỉ sửa deck dự phòng.

## Prompt 3 — 14:59 28/11/2026

```text
lập kế hoạch sửa slide từng trang, chỉ sửa deck dự phòng
```

**Claude:**

Mình đã đọc xong 21 slide Injection và slide A10. Giờ mình kiểm slide nào đang nằm trên đường chính (phím `M`), rồi viết kế hoạch ra file.

Mình đã lập kế hoạch sửa từng slide ở [draft/Ke_hoach_sua_slide_An.md](draft/Ke_hoach_sua_slide_An.md). File nằm trong `draft/` nên không bị commit.

**Hướng sửa chung, theo góp ý của thầy:**
- **Mỗi lỗi có định nghĩa riêng.** Slide 17 tách thành 2 slide: một cho SQL injection, một cho XSS phân rõ phản chiếu và lưu trữ. Mỗi slide có ví dụ trên EShop và ví dụ bên ngoài, ví dụ bên ngoài gắn nhãn "Ví dụ ngoài EShop".
- **Sửa "quy trình ngược".** Thêm slide "Tester cần output như thế nào" ngay sau phần dấu hiệu, trước khi chọn công cụ. Phần lọc 40 → 6 chỗ (slide 21–23) chuyển xuống sau phần công cụ, thành bước "rule cần bắt những chỗ nào" trước khi viết rule.
- **Bớt chữ, thêm ảnh thật.** Lấy frame từ 14 clip vừa quay lại (1920×1080) cho các slide 18, 27, 28, 29, 30, 31, 78.

**Thứ tự chương mới:**

| Đoạn | Slide |
| --- | --- |
| Định nghĩa | Bìa → SQLi là gì → XSS là gì → Dấu hiệu |
| Chọn công cụ | **Output tester cần** → Tiêu chí → Chọn công cụ → Semgrep là gì |
| Ruleset có sẵn | Cài → Quét ruleset có sẵn → Vì sao bỏ sót dòng 144 (+ ảnh) |
| Rule | **Lấy rule có sẵn ở đâu** → **Cách viết rule** → Rule cần bắt chỗ nào (40 → 6) → Code an toàn → Viết rule EShop → **Tùy chỉnh rule** → Output → Kiểm thử rule (giải thích nhãn) |
| Kết quả | PoC → Kết quả → Sửa → Giới hạn → Best practice |

**Các góp ý theo từng slide:**

| Slide | Cách xử lý |
| --- | --- |
| 19 | Paper ghi rõ nội dung, ví dụ "[P1] Splendor (XSS lưu trữ, PHP)". Bỏ "slide 69 và 71" vì số slide sẽ dời |
| 22 | Đặt 2 cách viết (chuỗi cố định và chuỗi có `${}`) cạnh nhau, liệt kê đủ 6 chỗ, mỗi chỗ có lý do |
| 23 | Đổi thành "từ khóa tìm kiếm" |
| 27 | Ghi rõ dòng 144 là SQL injection ở ô tìm kiếm, kèm ảnh code |
| 30 | Giải thích nhãn: `ruleid` là dòng dưới phải bị bắt, `ok` là dòng dưới không được bị bắt |

Chương tăng từ 21 lên 26 slide, deck thành 96 slide.

**An cần chốt 4 điểm trước khi mình sửa:**
1. Thứ tự mới ở trên có đúng ý thầy "quy trình bị ngược, trình bày lộn" không? Đổi riêng chương Injection thì chương của Hương và Ngọc sẽ khác khung, nên cần báo nhóm.
2. Đề xuất thêm 2 slide mới vào đường chính (phím `M`): "Output tester cần" và "Cách viết rule". An đồng ý không?
3. Nhóm có chấp nhận deck dài thêm 5 slide không? Số slide các chương sau sẽ dời +5.
4. Slide "Tùy chỉnh rule": làm thật một ví dụ (sửa một rule của `p/expressjs` rồi chạy test, mất khoảng 30–45 phút), hay chỉ ghi các bước?

## Prompt 4 — 15:21 28/11/2026

```text
thêm những lưu ý sau vào kế hoạch:

<pasted_content id="757b">
- Slide cần trình bày mạch lạc và dễ hiểu hơn các khái niệm
17 - Đổi tên XSS lưu trữ/ phản chiếu lại đúng tên tiếng anh để người đọc dễ nhận biết (áp dụng cho cả slide), thêm ví dụ cho các mục nêu (nếu trong eshop không có thì có đánh dấu ví dụ bên ngoài)
19 - Viết tên của paper P1 và P10 vào slide 19, nếu tên 2 paper này dài quá thì ghi ở khoảng trống dưới bảng
- Rule có sẵn là gì, một file hay đường dẫn, Rule được cài đặt như thế nào
</pasted_content id="757b">
```

**Claude:**

Now updating the plan file.

Mình đã thêm 4 lưu ý vào [draft/Ke_hoach_sua_slide_An.md](draft/Ke_hoach_sua_slide_An.md).

**1. Trình bày mạch lạc, khái niệm dễ hiểu hơn:** thêm làm nguyên tắc số 6 ở mục 1. Mỗi khái niệm mới (rule, ruleset, finding, nhãn test, placeholder `?`, UNION…) được giải thích bằng một câu ngay lần đầu xuất hiện, kèm ví dụ. Mỗi slide có câu dẫn nối với slide trước.

**2. Slide 17, tên XSS bằng tiếng Anh và ví dụ cho mọi mục:**
- Thêm nguyên tắc số 7: cả chương dùng **Reflected XSS** và **Stored XSS**. Lần đầu xuất hiện thì ghi kèm nghĩa tiếng Việt.
- Mình đã tìm những chỗ cần đổi: slide 17, 19 (đang ghi "XSS lưu trữ") và slide 33 (đang ghi "self-XSS", sẽ ghi "Stored XSS" và giải thích self-XSS là gì). Slide 16 đã dùng "Stored XSS" sẵn.
- Mỗi mục trong bảng của 17a, 17b đều phải có ví dụ. Mục nào EShop không có thì dùng ví dụ ngoài, gắn nhãn "Ví dụ ngoài EShop".

**3. Slide 19, tên paper:** mình lấy tên đầy đủ từ slide 87 và 89. Vì tên dài nên đặt ở khoảng trống dưới bảng, trong bảng chỉ giữ `[P1]`, `[P10]`:
- [P1] *Splendor: Static Detection of Stored XSS in Modern Web Applications* (ISSTA 2023)
- [P10] *Efficient Static Vulnerability Analysis for JavaScript with Multiversion Dependency Graphs* (Graph.js, PLDI 2024)

**4. Rule có sẵn:** slide mới "Lấy rule có sẵn ở đâu" giờ phải trả lời 3 câu hỏi:
- **Rule có sẵn là gì?** Đoạn YAML do Semgrep và cộng đồng viết sẵn, cùng dạng với file rule của nhóm. Nhiều rule gom lại thành ruleset.
- **Là file hay đường dẫn?** `--config` nhận cả hai: tên trên Registry (`p/owasp-top-ten`, `r/<id>`) hoặc đường dẫn tới file YAML trên máy (`scripts/semgrep_eshop_rules.yaml`).
- **Cài đặt thế nào?** Rule trên Registry không cần cài, Semgrep tải về mỗi lần quét. Vì vậy lệnh quét `p/owasp-top-ten` cần có mạng. Muốn sửa rule hoặc chạy không có mạng thì tải file YAML về rồi trỏ `--config` vào file đó.

Điểm "tải mỗi lần quét" mình ghi theo hiểu biết về Semgrep và theo ghi chú "phải có mạng" trong kịch bản. Mình đã đưa vào danh sách cần kiểm lại trên trang Semgrep trước khi ghi lên slide.

Kế hoạch vẫn chờ An chốt 4 điểm ở mục 6 (thứ tự chương, slide vào đường chính, thêm 5 slide, ví dụ tùy chỉnh rule) thì mình mới bắt đầu sửa HTML.

## Prompt 5 — 16:12 28/11/2026

```text
silde 21 22 23 có quan trọng không, có thể bỏ không
```

**Claude:**

Không nên bỏ hẳn, nhưng **gộp 3 slide còn 2 được**.

## Vì sao 3 slide này quan trọng
- **Đây là phần "cách tìm lỗi", phần chính của chương.** README slide ghi phần lỗ hổng phải dạy "cách tìm (dấu hiệu → lệnh tìm → PoC)". Slide 21 chứa đúng lệnh tìm (2 lệnh grep). Bỏ đi thì chương chỉ còn "chạy công cụ và đọc kết quả".
- **Ba slide này khớp với "Năm bước kiểm thử" ở slide 14** của phần lý thuyết:
  - Slide 21–22 ứng với bước 2 "Liệt kê mọi chỗ nhận dữ liệu".
  - Slide 23 ứng với bước 1 "Hiểu yêu cầu" (tra đặc tả SEC-04, SEC-05). Slide 14 nhấn mạnh "không biết thế nào là đúng thì không nhận ra chỗ sai".
- **Ba chương có cùng khung.** Hương (46–48) và Ngọc (62–64) đều có 3 slide "Cách tiếp cận" tương ứng. Kịch bản Q&A ([Kich_ban_thuyet_trinh.md:339](slides/Kich_ban_thuyet_trinh.md#L339)) trả lời câu "bắt đầu tìm từ đâu trên app khác?" bằng đúng 3 chương này: 40 → 6, 31 → 17, 24 → 5.
- **Thầy góp ý slide 22, 23 theo hướng làm rõ, không bảo bỏ.** Nếu bỏ thì dễ bị hiểu là né góp ý.
- **3 slide này không nằm trên đường chính (phím `M`).** Lúc trình bày An không chiếu chúng, nên giữ lại không tốn thời gian nói. Chúng chủ yếu để người đọc deck và để mở khi có câu hỏi.

## Đề xuất: gộp còn 2 slide

| Slide mới | Gộp từ | Nội dung |
| --- | --- | --- |
| **Từ 40 chỗ còn 6 chỗ cần xem** | 21 + 22 | 2 lệnh grep (40 chỗ), 2 cách viết đặt cạnh nhau (chuỗi cố định và chuỗi có `${}`), danh sách 6 chỗ, mỗi chỗ một lý do. Trả lời góp ý "vì sao 6 chỗ" |
| **Code an toàn phải viết thế nào** | 23 | Giữ, đổi thành "từ khóa tìm kiếm", thêm câu: cột này chính là `message` của rule và là cách sửa ở slide 34 |

Lý do 21 + 22 gộp được: slide 21 chỉ có câu dẫn và 2 lệnh, còn phần lý do "vì sao bắt đầu từ đây" có thể rút còn 1 dòng.

**Nếu bắt buộc phải bớt thêm**, có thể gộp cả 3 thành một slide, bỏ cột đặc tả của slide 23. Khi đó mất ý "tra đặc tả để biết đúng sai", và chương Injection sẽ lệch khung so với 2 chương kia.

Nếu An đồng ý gộp còn 2, chương sẽ thành 25 slide (+4 thay vì +5) và mình cập nhật kế hoạch theo.

## Prompt 6 — 16:19 28/11/2026

```text
tạm để đó. Nhưng tôi thấy thạy sao không đẩy slide 21-23 lên trước mấy slide chọn công cụ semgrep, thế có hợp lí hơn không
```

**Claude:**

Đúng, đưa 21–23 lên trước phần chọn công cụ hợp lý hơn, và hợp lý hơn cả phương án mình đề xuất (chuyển xuống sau phần rule).

## Vì sao hợp lý hơn
- **Khớp "Năm bước kiểm thử" ở slide 14:** Hiểu yêu cầu → Liệt kê chỗ nhận dữ liệu → Hỏi → **Công cụ** → Chứng minh. Công cụ là bước 4, dùng để "thu hẹp chỗ cần xem", tức là phải biết cần xem gì trước rồi mới chọn công cụ. Hiện deck chọn Semgrep (slide 20) rồi mới nói cách tiếp cận (21–23), nên đúng là "quy trình bị ngược".
- **Tiêu chí chọn công cụ có cơ sở:** tiêu chí 2 ("soát hết các chỗ gọi database") và tiêu chí 4 ("nối chỗ lưu với chỗ hiển thị") rút ra thẳng từ việc liệt kê 40 chỗ và 4 chỗ in HTML. Đặt 21–23 trước thì người xem thấy vì sao có các tiêu chí đó.
- **Chuyển cảnh tự nhiên:** slide 22 đã kết bằng câu "Semgrep thay cho việc lọc bằng mắt…", câu này chính là cầu nối sang phần công cụ. Hiện câu đó đứng sau slide đã chọn Semgrep nên bị thừa.
- **Đúng thứ tự thật:** ghi chú của slide 19 và 22 ghi nhóm rà code EShop và biết dòng 144 trước, rồi mới chạy tool và viết rule.
- **Đáp ứng góp ý "output tester cần":** slide 23 (code an toàn phải viết thế nào) cho ra "cách sửa", một phần của output tester cần. Đặt slide "Output tester cần" ngay sau 23 là liền mạch.

## Thứ tự đề xuất sau khi đổi

| Đoạn | Slide |
| --- | --- |
| Lỗi là gì | Bìa (16) → SQLi là gì (17a) → XSS là gì (17b) → Dấu hiệu (18) |
| Cách tiếp cận | Bắt đầu từ đâu (21) → Từ 40 còn 6 chỗ (22) → Code an toàn (23) |
| Chọn công cụ | **Output tester cần** (mới) → Tiêu chí (19) → Chọn công cụ (20) |
| Semgrep | Semgrep là gì (24) → Cài (25) → Quét ruleset có sẵn (26) → Vì sao bỏ sót (27) |
| Rule | **Rule có sẵn** (mới) → **Cách viết rule** (mới) → Viết rule EShop (28) → **Tùy chỉnh rule** (mới) → Output (29) → Kiểm thử rule (30) |
| Kết quả | PoC (31) → Kết quả (32, 33) → Sửa (34) → Giới hạn (35) → Best practice (36) |

Đổi như vậy thì bỏ được slide "Rule cần bắt những chỗ nào" trong kế hoạch cũ. Slide "Viết rule EShop" chỉ cần nhắc lại "6 chỗ ở slide trước là cái rule phải bắt".

## Lưu ý
- Chương của Ngọc (60–64) đang theo thứ tự cũ: tiêu chí → chọn công cụ → cách tiếp cận. Chương của Hương còn đặt cách tiếp cận sau cả phần demo baseline (46–48). Nếu chỉ đổi chương Injection thì 3 chương lệch khung. Góp ý "quy trình bị ngược" của thầy có thể áp dụng cho cả 3, nên An nên báo nhóm.

An muốn mình cập nhật kế hoạch theo thứ tự này không?

## Prompt 7 — 16:33 28/11/2026

```text
cập nhật kế hoạch theo thứ tự này đi
```

**Claude:**

Mình đã cập nhật [draft/Ke_hoach_sua_slide_An.md](draft/Ke_hoach_sua_slide_An.md) theo thứ tự mới: slide 21–23 đưa lên ngay sau phần dấu hiệu, đứng trước phần chọn công cụ.

**Mục 2, bảng thứ tự** giờ chia 6 đoạn, giữ nguyên số slide cũ để dễ đối chiếu:

| Đoạn | Slide (số cũ) |
| --- | --- |
| Lỗi là gì | 16 → 17a SQLi → 17b XSS → 18 |
| Cách tiếp cận | **21 → 22 → 23** |
| Chọn công cụ | Output tester cần (mới) → 19 → 20 |
| Semgrep với ruleset có sẵn | 24 → 25 → 26 → 27 |
| Rule | Rule có sẵn (mới) → Cách viết rule (mới) → 28 → Tùy chỉnh rule (mới) → 29 → 30 |
| Kết quả | 31–36, và 78 (A10) |

Bên dưới bảng có thêm phần "Vì sao thứ tự này hợp lý hơn", gồm 5 lý do đã bàn: khớp "Năm bước kiểm thử" ở slide 14, tiêu chí công cụ rút ra từ cách tiếp cận, câu chuyển ở slide 22, slide 23 nối sang phần output, và đúng thứ tự nhóm đã làm thật.

**Mục 3, chi tiết từng slide** đã sắp lại theo đúng thứ tự mới và sửa các câu nối:
- **Slide 21:** câu dẫn gắn với bước 2 "Liệt kê" của slide 14.
- **Slide 22:** giữ câu "Semgrep thay cho việc lọc bằng mắt…" làm câu chuyển sang phần công cụ.
- **Slide 23:** cột "Code an toàn phải" là cách sửa mà output công cụ phải chỉ ra, và sau này thành `message` của rule.
- **Slide "Output tester cần":** đặt sau 23, mở đầu bằng "đã biết 6 chỗ cần xem…".
- **Slide 28:** câu dẫn "rule phải bắt đúng 6 chỗ đã lọc". `message` của rule lấy từ slide 23.
- Bỏ slide "Rule cần bắt những chỗ nào" của kế hoạch cũ, vì slide 21 đã làm việc này.

**Số slide không đổi:** chương vẫn 26 slide (+5), deck thành 96.

**Mục 6, phần cần chốt:**
- Điểm 1 giờ ghi An đã chốt thứ tự mới, còn lại việc báo nhóm. Chương của Ngọc và Hương vẫn đặt cách tiếp cận sau phần chọn công cụ.
- Còn 3 điểm chờ An: slide nào vào đường chính, nhóm có chấp nhận thêm 5 slide không, và có làm thật ví dụ tùy chỉnh rule không.

## Prompt 8 — 16:43 28/11/2026

```text
- hãy gợi ý slide nội dung quan trọng vào đường chính. Khi thuyết trình là giải thích cho những người mới hiểu rõ về công cụ của mình
- slide phần mình tự sửa không cần qua chấp nhận của nhóm
- Chỉ cần có thể giải thích qua rule là như thê nào không cần ví dụ tùy chỉnh chi tiết
```

**Claude:**

Mình đã cập nhật kế hoạch ([draft/Ke_hoach_sua_slide_An.md](draft/Ke_hoach_sua_slide_An.md)) theo 3 ý của An.

## Đường chính đề xuất (mục 6 mới)
Mục tiêu là người mới nghe xong hiểu được Semgrep là gì, rule là gì, dùng thế nào và ra kết quả gì. Slide dùng để giải thích khái niệm; output thật thì xem trên terminal lúc demo live.

| # | Slide (số theo thứ tự mới) | Vì sao chọn | Khoảng |
| --- | --- | --- | --- |
| 1 | SQL injection là gì | Phải hiểu lỗi trước khi xem công cụ tìm lỗi | 15 giây |
| 2 | XSS là gì (Reflected, Stored) | Như trên; thầy góp ý trực tiếp slide này | 15 giây |
| 3 | Tester cần output như thế nào | Đặt mục tiêu cho cả phần công cụ | 15 giây |
| 4 | Chọn công cụ | Vì sao là Semgrep | 15 giây |
| 5 | Semgrep hoạt động thế nào | 3 khái niệm cốt lõi: rule, ruleset, finding | 15 giây |
| | *Demo live: output ruleset OWASP* | | 30 giây |
| 6 | Rule có sẵn: là gì, lấy ở đâu, dùng thế nào | Câu thầy hỏi; nối từ ruleset vừa chạy | 15 giây |
| 7 | Cấu trúc một rule | Hiểu rule viết thế nào trước khi xem rule của nhóm | 20 giây |
| | *Demo live: file rule + output custom rule* | | 40 giây |
| 8 | Kết quả: một dấu nháy… | Lỗi khai thác được thật | 15 giây |
| 9 | Best practice | Chốt bài học | 15 giây |

So với hiện tại:
- **Thêm vào đường chính:** 2 slide định nghĩa, "Output tester cần", "Semgrep hoạt động thế nào", "Rule có sẵn", "Cấu trúc rule".
- **Bỏ khỏi đường chính:**
  - Slide 19 (tiêu chí): lý do chọn công cụ đã nói ở slide "Chọn công cụ".
  - Slide 28 (rule EShop): file rule đã mở trong VS Code lúc demo.
- Cách tiếp cận (21–23), cài đặt, output, kiểm thử rule, PoC thì để mở khi có câu hỏi.

**Lưu ý thời lượng:** đường chính này mất khoảng **3 phút 25 giây**, dài hơn khung 2 phút 28 giây trong kịch bản khoảng 1 phút. Nếu phải giữ khung giờ thì bỏ dần theo thứ tự:
1. Bỏ slide Best practice, nói 1 câu khi đang ở slide Kết quả.
2. Gộp 2 slide định nghĩa thành 1.
3. Bỏ slide "Chọn công cụ".

## Hai thay đổi khác
- **Slide "Tùy chỉnh rule":** chỉ giải thích các bước (lấy YAML → sửa mẫu → `pattern-not` → `paths` → `severity`/`message` → `--test`), không làm ví dụ chạy thật. Mình cũng bỏ việc này khỏi bước kiểm nội dung.
- **Không cần nhóm duyệt:** mình bỏ các câu hỏi "nhóm có chấp nhận không". Mục 7 giờ chỉ còn:
  1. Chốt thời lượng: giữ 2 phút 28 giây hay dài hơn. Khung giờ nằm trong kịch bản chung nên nếu đổi thì báo Ngọc.
  2. Báo nhóm để biết (không cần duyệt): chương Injection đổi thứ tự và thêm 5 slide, nên số slide các chương sau dời +5.

Khi An chốt thời lượng, mình bắt đầu bước 2 của kế hoạch: lấy ảnh từ các clip.

## Prompt 9 — 16:52 28/11/2026

```text
không bỏ slide 19 khỏi đường chính
bắt đầu lấy ảnh từ clip hoặc hướng dẫn lấy ảnh cần thiết
Làm dưới máy trước, không tự commit là push
```

**Claude:**

Mình đang sửa 2 điểm nhỏ: chọn frame có dòng 144 được bôi sáng và con trỏ chuột không che số dòng, và tách số dòng khỏi code trong ảnh dựng lại.

Mình đã tạo **9 ảnh** trong `slides/img_html/`. Tất cả chỉ nằm trên máy, chưa commit hay push. Kế hoạch cũng đã cập nhật: slide 19 vẫn nằm trên đường chính, và mục 4 ghi lại danh sách ảnh.

## Ảnh đã tạo

| Ảnh | Nội dung | Dùng cho slide |
| --- | --- | --- |
| `inj_code_server_141_163.png` | `server.js` dòng 141–163, tô vàng dòng 142, 144 (ghép chuỗi) và 160 (dùng `?`) | Dấu hiệu, Vì sao bỏ sót dòng 144, Từ 40 còn 6 |
| `inj_finding_144.png` | Finding thật ở dòng 144: tên rule, Blocking, message, dòng code (dòng 144 được bôi sáng) | Output tester cần, Output Semgrep |
| `inj_summary_20.png` | Scan Summary: `Ran 3 rules on 25 files: 20 findings` | Viết rule cho EShop |
| `inj_rule_sqli.png` | Rule SQLi: `id`, `message`, `metadata`, `pattern-regex` | Cấu trúc một rule, Viết rule |
| `inj_rule_xss.png` | Rule XSS: `pattern-either`, `pattern-not` | Cấu trúc một rule |
| `inj_test_labels.png` | File test với nhãn `// ruleid:` và `// ok:` | Kiểm thử rule |
| `inj_test_2of2.png` | Lệnh `--test` và `2/2: ✓ All tests passed` | Kiểm thử rule |
| `inj_exit1.png` | `Findings: 20 (20 blocking)`, `echo $?` ra `1` | Kiểm thử rule (phần Checkpoint) |
| `inj_poc_sqli.png` | PoC SQLi-2 (`SQLITE_ERROR`) và SQLi-3 (UNION, 2 dòng credential) | PoC, A10 |

**Cách mình làm:**
- **Ảnh terminal** cắt từ frame của clip quay lại (1920×1080). Mình chọn frame có con trỏ chuột không che số liệu.
- **Ảnh code và file rule** dựng lại từ file thật trong repo (nền sáng, có số dòng). Lý do: frame VS Code trong clip bị lẫn chữ "Unknown word" của spell checker và dòng blame của GitLens. Cách này giống Hương làm ảnh `server.js` cho slide A01. Script để chạy lại nằm ở `C:\Users\ASUS\AppData\Local\Temp\claude\aad6861cb0df2b4f\634d49e1-ca3f-4047-845b-2789df6408ba\scratchpad\make_slide_imgs.py`.
- **Kiểm thông tin nhạy cảm:** không ảnh nào có MSSV, token hay email cá nhân. Rule được cắt từ dòng 20 nên không có dòng 2 (tên và MSSV). Có 2 điểm An nên biết:
  - `inj_exit1.png` có dòng prompt `ASUS@LAPTOP-…`, tức tên máy. Đây là cùng loại thông tin An đã đồng ý để nguyên trong video.
  - `inj_poc_sqli.png` có mật khẩu mẫu `Admin123!`. Đây là dữ liệu có sẵn của EShop và đã xuất hiện trên slide 31 hiện tại.

## An cần tự chụp 1 ảnh: trang Semgrep Registry
Ảnh này dùng cho slide "Rule có sẵn: là gì, lấy ở đâu".
1. Mở `https://semgrep.dev/r` trong trình duyệt. **Đăng xuất hoặc dùng cửa sổ ẩn danh** để không lộ tên tài khoản và email.
2. Tìm `p/expressjs` (ruleset duy nhất bắt được dòng 144) hoặc `p/owasp-top-ten`.
3. Chụp vùng có tên ruleset, số rule và danh sách rule. Nếu được, mở thêm một rule để thấy phần YAML.
4. Lưu thành `slides/img_html/inj_registry.png`.

Bước tiếp theo trong kế hoạch là kiểm các nội dung mới trước khi đưa lên slide: 2 CVE ví dụ, cú pháp `r/<id>`, việc Registry tải rule mỗi lần quét, và Playground. Sau đó mới sửa HTML.

## Prompt 10 — 17:02 28/11/2026 (kèm ảnh)

```text
các ảnh này đúng chưa, tự lưu ảnh cho tôi
```

**Claude:**

Bốn ảnh An chụp đều đúng, dùng được: chụp khi chưa đăng nhập (góc phải ghi "Sign in"), không có tên tài khoản hay email. Mình đã lưu 3 ảnh vào `slides/img_html/` (chưa commit):

| File đã lưu | Lấy từ | Dùng cho slide |
| --- | --- | --- |
| `inj_registry_search.png` | Ảnh 1, cắt phần tìm "expressjs" và thẻ ruleset | Rule có sẵn |
| `inj_registry_owasp.png` | Ảnh 3, cắt phần đầu trang ruleset `owasp-top-ten`: mô tả, lệnh `semgrep --config "p/owasp-top-ten"`, dòng "1800 of 2360 rules are Pro rules" | Rule có sẵn |
| `inj_playground_rule.png` | Ảnh 4, nguyên ảnh: YAML của rule (id, message, severity, metadata) bên trái, code test có nhãn `// ruleid:` bên phải | Cấu trúc một rule, Kiểm thử rule |

**Ảnh 2** (tìm "owasp-top-ten") trùng ý với ảnh 1 nên mình không lưu.

**Một chi tiết hay từ ảnh 3:** ruleset có 2360 rule, trong đó 1800 rule Pro cần đăng nhập. 2360 − 1800 = **560**, đúng con số "560 Code rules" hiện trong Scan Status lần quét của nhóm. Như vậy, khi không đăng nhập, Semgrep CE tải về 560 rule miễn phí, rồi chỉ chạy 75 rule hợp với ngôn ngữ của EShop. Điều này trả lời luôn câu "rule có sẵn được cài thế nào": rule không cài trước mà tải về mỗi lần quét. Mình đã ghi điểm này vào kế hoạch. Số rule trên Registry có thể thay đổi, nên trên slide cần ghi ngày chụp 28/11.

**Ảnh 4 cũng có ích cho slide Kiểm thử rule:** rule mẫu của chính Semgrep dùng nhãn `// ruleid:` trong code test. Tức là cách gắn nhãn của nhóm theo đúng chuẩn của Semgrep, không phải nhóm tự đặt ra.

Hiện có 12 ảnh mới, chưa commit. Bước tiếp theo là kiểm các nội dung mới (2 CVE ví dụ, cú pháp `r/<id>`) rồi bắt đầu sửa HTML.

## Prompt 11 — 17:08 28/11/2026

```text
kiểm nội dung mới rồi bắt đầu sửa slide theo từng phần mỗi lần. Rồi giải thích cho tôi, tôi cần hiểu chi tiết slide và bài làm của mình
```

**Claude:**

Đã kiểm xong nội dung mới. Bây giờ mình đọc mã HTML của phần 1 (slide 16–18) để sửa.

Mình đang dựng công cụ xem trước để chụp từng slide vừa sửa và kiểm chữ có tràn khung không.

Slide XSS bị tràn (nội dung đè lên tiêu đề), còn slide Dấu hiệu có chữ trong ảnh code quá nhỏ. Mình sửa bố cục hai slide này.

Phần 1 đã sửa xong trên máy, chưa commit. Deck dự phòng giờ có **92 slide**, vì slide 17 được tách làm hai. Mình đã chụp lại từng slide để kiểm: không còn chữ tràn khung.

## Kiểm nội dung mới (trước khi đưa lên slide)

| Nội dung | Kết quả |
| --- | --- |
| CVE-2023-34362 | Đúng: MOVEit Transfer, SQL injection, kẻ tấn công **không cần đăng nhập** vẫn truy cập được database (CVSS 9.8) |
| CVE-2024-4439 | Đúng: WordPress, **Stored XSS** qua tên hiển thị của người dùng |
| Trường bắt buộc của một rule | Đúng theo tài liệu Semgrep: `id`, `message`, `severity`, `languages` và một mẫu (`pattern` / `patterns` / `pattern-either` / `pattern-regex`) |
| Nhãn `ruleid` / `ok` | Đúng: `ruleid` chống bỏ sót (false negative), `ok` chống báo nhầm (false positive) |
| Cú pháp `r/<id>` | **Không có trong tài liệu**, nên không ghi lên slide |
| `Home.jsx:64` có phải Reflected XSS không | **Không hẳn**: chữ lấy từ ô nhập chứ không từ URL (xem slide 18) |

Mình đã ghi các kết quả này vào mục 1b của kế hoạch.

## Phần 1 đã sửa: "Lỗi là gì" (slide 16–19)

### Slide 16: Bìa chương
- **Đã sửa:** sau tên paper [P1] thêm câu giải thích "(tìm Stored XSS bằng phân tích tĩnh mã nguồn)". CVE WordPress ghi rõ là "Stored XSS".
- **Ý nghĩa:** slide liệt kê nguồn tham khảo của chương: trang OWASP, mã lỗi CWE, 2 lỗ hổng có thật và bài báo.
- **Giải thích thuật ngữ:**
  - CWE-89 là mã quốc tế của SQL injection, CWE-79 là mã của XSS.
  - Phân tích tĩnh là đọc mã nguồn mà không chạy ứng dụng. Semgrep cũng làm cách này.

### Slide 17 (mới, đường chính): SQL injection là gì
- **Đã sửa:** tách từ slide "Injection là gì?" cũ, theo góp ý "mỗi lỗi phải có định nghĩa và ví dụ".
- **Nội dung:**
  - Định nghĩa chung: Injection (A05) là dữ liệu người dùng nhập bị ghép vào câu lệnh rồi chạy như một phần của lệnh. EShop có 2 dạng: SQL injection và XSS.
  - Định nghĩa SQL injection, kèm 2 ví dụ đặt cạnh nhau:
    - **Trên EShop:** ô tìm kiếm ở `server.js:144`. Gõ `' OR '1'='1` thì ra cả 5 sản phẩm.
    - **Ngoài EShop** (có nhãn): MOVEit 2023.
- **Vì sao `' OR '1'='1` lại ra cả 5 sản phẩm?** Câu SQL gốc là `... WHERE name LIKE '%<chữ gõ>%'`. Dấu `'` đầu tiên đóng chuỗi sớm, phần `OR '1'='1` trở thành một phần của lệnh. `'1'='1'` luôn đúng, nên điều kiện WHERE đúng với mọi dòng. Người dùng đã **sửa được câu lệnh**, đó chính là bản chất của injection.
- **Nói khi trình bày:** "SQL injection là khi chữ người dùng gõ trở thành một phần của câu SQL. Ở EShop, gõ một dấu nháy và một điều kiện luôn đúng vào ô tìm kiếm là lấy được cả bảng. Ngoài đời, lỗi cùng loại ở MOVEit năm 2023 cho phép người không cần đăng nhập đọc được database."

### Slide 18 (mới, đường chính): XSS: Reflected XSS và Stored XSS
- **Đã sửa:** dùng tên tiếng Anh (kèm nghĩa tiếng Việt), có bảng 2 dạng, mỗi dạng đều có ví dụ.
- **Hai dạng khác nhau ở đường đi của chữ độc:**
  - **Reflected XSS:** chữ độc nằm trong request, thường là một link. Server in lại ngay trong trang trả về. Kẻ tấn công gửi link cho nạn nhân, nạn nhân bấm vào là script chạy. Không lưu lại ở đâu cả.
  - **Stored XSS:** chữ độc được lưu vào database, rồi chạy **mỗi lần có người mở trang**, kể cả người khác. Vì vậy loại này nguy hiểm hơn. Trên EShop: tên người dùng (`App.jsx:27`), địa chỉ giao hàng hiện ở trang admin (`App.jsx:801`). Nghĩa là khách đặt địa chỉ chứa script thì script chạy trên máy admin.
- **Điểm cần nắm chắc (mình mới phát hiện khi kiểm code):**
  - `Home.jsx:64` in lại chữ tìm kiếm như HTML. Nhưng chữ lấy từ ô nhập (`useState`), không lấy từ URL.
  - Vì vậy kẻ tấn công không thể gửi link cho người khác, và script chỉ chạy trên máy của chính người gõ.
  - Slide cũ gọi đây là "XSS phản chiếu", chưa chính xác. Slide mới ghi rõ "EShop không có Reflected XSS qua link" và dùng ví dụ Reflected XSS ngoài EShop, đúng như thầy dặn.
- **Nếu bị hỏi "vậy Home.jsx:64 có phải lỗi không?":** "Có. Code vẫn sai vì in chữ người dùng như HTML, nên rule của nhóm vẫn bắt chỗ này. Chỉ là hiện tại không có cách đưa chữ độc tới người khác. Nếu sau này trang đọc từ khóa từ URL, ví dụ `?search=`, thì nó thành Reflected XSS thật."

### Slide 19: Dấu hiệu của Injection nằm ở đâu?
- **Đã sửa:** thay 2 dòng code dạng chữ bằng **ảnh code thật** của `server.js`, tô vàng dòng cần nhìn. Mỗi ảnh có 1 câu kết luận.
- **Cách đọc slide:**
  - **Dòng 142:** `searchQuery` lấy thẳng từ `req.query.search`, tức tham số `?search=` mà web gửi lên.
  - **Dòng 144:** biến đó được nhét vào câu SQL bằng `${...}`, nên **có lỗi**.
  - **Dòng 160:** câu SQL cố định, có dấu `?` giữ chỗ. Giá trị `req.params.id` gửi riêng trong mảng `[...]`, database coi nó là dữ liệu chứ không phải lệnh, nên **an toàn**.
- **Ý chính:** chỉ cần nhìn cách viết một dòng là phân biệt được an toàn hay không. Nhưng khi chạy thì gõ chữ bình thường vẫn ra kết quả đúng, phải gõ ký tự đặc biệt mới lộ lỗi. Vì vậy phải **đọc code**, và đó là lý do chọn công cụ đọc code (SAST) như Semgrep.

## Ảnh và file mới
- Thêm 2 ảnh: `inj_code_144.png`, `inj_code_160.png`, dựng từ `server.js` thật.
- Tổng cộng có 14 ảnh mới và file HTML đã sửa. Tất cả **chưa commit**.

**Phần tiếp theo (phần 2: Cách tiếp cận)** là chuyển slide 21–23 cũ lên ngay sau slide Dấu hiệu, giải thích rõ "vì sao còn 6 chỗ" và sửa "từ khóa tìm kiếm". An xem lại phần 1 (mở file HTML trong trình duyệt, slide 16–19). Nếu ổn thì mình làm tiếp phần 2.

## Prompt 12 — 18:48 28/11/2026

```text
16 - Không cần thêm câu giải thích, trả lại slide 16 như cũ
17, 18 - nếu có ví dụ trong eshop thì lấy rõ ví dụ trong eshop thôi không cần thêm ví dụ ngoài. Bỏ các "câu hỏi cần trả lời"
Giải thích cho tôi slide 19: dòng 144 là lỗi còn dòng 160 là an toàn đúng không
```

**Claude:**

Các chỗ còn lại thuộc phần của bạn khác, không đụng. Chạy lại, bỏ dòng kiểm đó:

Số dòng đổi quá lớn, có thể do ký tự xuống dòng (CRLF). Kiểm tra:

Python trên Windows ghi CRLF. Đổi lại về LF như file gốc:

Mình đã sửa slide 16–18 theo ý An. File vẫn chỉ sửa trên máy, chưa commit.

## Đã sửa
- **Slide 16 (bìa chương):** đã trả về đúng như cũ.
- **Slide 17 (SQL injection):**
  - Bỏ ví dụ MOVEit và câu "Câu hỏi cần trả lời".
  - Chỉ giữ ví dụ trên EShop. Mình thêm câu SQL sau khi bị chèn để người xem thấy rõ: `... WHERE name LIKE '%' OR '1'='1%'`.
- **Slide 18 (XSS):**
  - Bỏ CVE WordPress và câu "Câu hỏi cần trả lời".
  - Stored XSS giờ chỉ dùng ví dụ EShop (`App.jsx:27`, `App.jsx:801`).
  - **Reflected XSS vẫn giữ ví dụ ngoài EShop** (có nhãn), vì EShop không có Reflected XSS qua link. Đây đúng là trường hợp "trong EShop không có thì đánh dấu ví dụ bên ngoài" như An đã dặn.

Mình đã chụp lại slide 16–18 để kiểm: không bị tràn chữ.

## Slide 19: Dòng 144 có lỗi, dòng 160 an toàn. Đúng vậy.

Code thật trong `server.js`:

```js
142  const searchQuery = req.query.search;
144  const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
145  db.all(query, [], ...)

160  db.get("SELECT * FROM products WHERE id = ?", [req.params.id], ...)
```

**Dòng 144 có lỗi (SQL injection):**
- Dòng 142 lấy `searchQuery` từ `?search=` trên URL, tức là chữ người dùng gõ vào ô tìm kiếm.
- Dòng 144 dùng `${searchQuery}` để **ghép thẳng chữ đó vào chuỗi SQL**, trước khi gửi cho database.
- Database nhận về một câu SQL hoàn chỉnh. Nó không biết đâu là phần lập trình viên viết, đâu là phần người dùng gõ.
- Gõ `' OR '1'='1` thì dấu `'` đóng chuỗi sớm, nên `OR '1'='1'` trở thành **một phần của lệnh**. Điều kiện luôn đúng nên trả về mọi sản phẩm.
- Dòng 145 truyền mảng tham số rỗng `[]`, nghĩa là không có giá trị nào được gửi riêng. Toàn bộ đã nằm sẵn trong chuỗi.

**Dòng 160 an toàn (câu lệnh có tham số):**
- Câu SQL là chuỗi cố định, có dấu `?` để giữ chỗ.
- Giá trị `req.params.id` (lấy từ đường dẫn `/api/products/:id`) được **gửi riêng** trong mảng `[req.params.id]`.
- Database nhận khung câu lệnh trước, rồi mới nhận giá trị và luôn coi giá trị đó là **dữ liệu**, không bao giờ là lệnh.
- Vì vậy gõ `1' OR '1'='1` thì database chỉ đi tìm sản phẩm có id đúng bằng chuỗi đó. Không tìm thấy thì trả về rỗng.

**Cách phân biệt nhanh khi đọc code:**

| Cách viết | Kết luận |
| --- | --- |
| `${...}` hoặc `+` ghép biến vào chuỗi SQL | Nguy hiểm |
| `?` trong câu lệnh, giá trị gửi riêng trong mảng | An toàn |

Đây cũng chính là điều rule Semgrep của nhóm tìm: nó bắt chuỗi SQL có `${...}` được truyền vào `db.all` hoặc `db.get`.

**Nói khi trình bày:**

> "Hai dòng này cùng truy vấn bảng sản phẩm. Dòng 144 ghép thẳng chữ tìm kiếm vào câu SQL nên có lỗi. Dòng 160 dùng dấu chấm hỏi giữ chỗ, giá trị gửi riêng, database chỉ coi nó là dữ liệu nên an toàn. Khi chạy, gõ chữ bình thường thì cả hai đều đúng. Chỉ khi đọc code mới thấy khác nhau, nên ta cần công cụ đọc code."

Nếu An thấy phần 1 ổn thì mình làm tiếp phần 2: đưa slide Cách tiếp cận (21–23 cũ) lên ngay sau slide 19.

## Prompt 13 — 18:57 28/11/2026

```text
Bỏ dòng ESHOP không có Reflected... trong slide 18
nên thay các từ "chứ" thành từ hay hơn, ví dụ:
17 - "Chữ người dùng gõ" thay bằng "Nội dung người dùng gõ"
18 - "Chữ độc đi đường nào" thay thành "Mã độc đi đường nào"
```

**Claude:**

Mình đã sửa slide 17–19 và chụp lại để kiểm: không có chữ tràn khung. Vẫn chỉ sửa trên máy, chưa commit.

**Slide 18**
- Đã bỏ dòng "EShop không có Reflected XSS qua link…".
- Bảng giờ chỉ còn 2 dạng: Reflected XSS (ví dụ ngoài EShop, có gắn nhãn) và Stored XSS (ví dụ trên EShop).

**Thay chữ "chữ" bằng từ khác** (slide 17–19 giờ không còn chữ "chữ" nào):

| Slide | Trước | Sau |
| --- | --- | --- |
| 17 tiêu đề | Chữ người dùng gõ thành một phần của câu SQL | **Nội dung** người dùng gõ thành một phần của câu SQL |
| 17 định nghĩa | Chữ người dùng gõ được ghép thẳng… | **Nội dung** người dùng gõ được ghép thẳng… |
| 18 tiêu đề | Chữ người dùng nhập bị trình duyệt chạy như script | **Nội dung** người dùng nhập bị trình duyệt chạy như script |
| 18 định nghĩa | Trang web in chữ người dùng nhập… | Trang web in **nội dung** người dùng nhập… |
| 18 cột bảng | Chữ độc đi đường nào | **Mã độc** đi đường nào |
| 19 chú thích dòng 144 | ghép thẳng chữ tìm kiếm | ghép thẳng **từ khóa tìm kiếm** |
| 19 box "Khi chạy" | Gõ chữ bình thường | Gõ **nội dung** bình thường |

Khi trình bày, An cũng nên dùng các từ mới này cho khớp với slide. Ví dụ: "nội dung người dùng gõ bị ghép thẳng vào câu SQL".

Nếu phần 1 đã ổn, mình làm tiếp phần 2: đưa 3 slide Cách tiếp cận lên ngay sau slide 19.

## Prompt 14 — 18:59 28/11/2026

```text
làm tiếp phần 2
```

**Claude:**

Xác minh các con số trước khi sửa (36 lệnh gọi database, 4 chỗ HTML thô, 6 chỗ còn lại):

Slide 22 bị tràn. Mình rút gọn câu dẫn, giảm cỡ chữ của bảng và đổi "In dạng chữ" thành "In dạng văn bản" cho khớp với cách dùng từ mới:

Phần 2 đã xong. Mình đã chụp lại slide 20–22 để kiểm: không còn chữ tràn khung. Vẫn chỉ sửa trên máy, chưa commit.

## Thứ tự mới của chương

| Số | Slide | Nhóm |
| --- | --- | --- |
| 16 | Bìa Injection | |
| 17–18 | SQL injection, XSS | Lỗi là gì |
| 19 | Dấu hiệu (dòng 144 và 160) | Lỗi là gì |
| **20** | **Điểm bắt đầu tìm Injection** | **Cách tiếp cận (mới chuyển lên)** |
| **21** | **Từ 40 chỗ tới những chỗ cần xem** | **Cách tiếp cận** |
| **22** | **Viết thế nào thì an toàn?** | **Cách tiếp cận** |
| 23–24 | Tiêu chí, Chọn công cụ | Chọn công cụ (làm ở phần 3) |
| 25… | Semgrep, Cài, Quét… | |

Giờ chương đi đúng quy trình: biết lỗi → liệt kê chỗ cần xem → biết code đúng phải thế nào → mới chọn công cụ. Đây là chỗ thầy góp ý "quy trình bị ngược".

## Slide 20: Điểm bắt đầu tìm Injection
**Đã sửa:** thêm câu dẫn nối từ slide 19: "Đã biết dấu hiệu, bước tiếp theo là **liệt kê**…"

**Cần hiểu:**
- Injection chỉ gây hại ở **điểm cuối**, tức là lúc dữ liệu vào câu SQL hoặc vào HTML. Vì vậy không cần lần theo mọi đường đi của dữ liệu, chỉ cần tìm các điểm cuối đó.
- Có 2 lệnh `grep`:
  - Lệnh 1 tìm mọi lệnh gọi database `db.all/get/run/prepare(` trong `server.js`. Kết quả: **36**.
  - Lệnh 2 tìm `dangerouslySetInnerHTML`, là cách React in HTML thô mà không escape. Kết quả: **4**.
- Mình đã chạy lại cả 2 lệnh, đúng 36 và 4.

**Nói:**
> "Lỗi chỉ xảy ra khi dữ liệu tới câu SQL hoặc HTML, nên nhóm liệt kê hết những chỗ đó bằng hai lệnh grep: 36 lệnh gọi database và 4 chỗ in HTML thô."

## Slide 21: Từ 40 chỗ tới những chỗ cần xem
Đây là slide thầy góp ý "làm rõ 6 chỗ".

**Đã sửa:**
- Thêm 2 ví dụ đặt cạnh nhau: chuỗi cố định thì **loại**, chuỗi có phần thay đổi thì **giữ**.
- Liệt kê đủ 6 chỗ.

**Cần hiểu:**
- **Cách lọc:** nếu câu SQL hoặc HTML là chuỗi viết sẵn, người dùng không sửa được thì loại. Chỉ giữ chỗ mà nội dung đổi theo biến.
- **Còn 2 chỗ gọi database:**
  - `server.js:131`: câu SQL được nối thêm từng đoạn bằng `query +=`, nên chưa phải chuỗi cố định và cần xem.
  - `server.js:145`: chạy biến `query` tạo ở dòng 144, có `${searchQuery}`.
  - 34 lệnh còn lại là chuỗi cố định nên loại.
- **Còn 4 chỗ HTML thô:** cả 4 đều in nội dung lấy từ biến, nên giữ cả 4.

**Nói:**
> "Chuỗi cố định thì người dùng không sửa được, nên nhóm chỉ giữ chỗ có phần thay đổi. Từ 40 còn 6. Cách lọc chỉ dựa vào cách viết câu lệnh, nên áp dụng được cho hệ thống khác."

## Slide 22: Viết thế nào thì an toàn?
**Đã sửa:**
- Câu dẫn mới giải thích vì sao **6 chỗ chỉ còn 5 dòng**: `server.js:131` chỉ nối thêm các đoạn cố định có `?` (`", role = ?"`, `" WHERE id = ?"`), giá trị vẫn gửi riêng trong `params`, nên an toàn. Mình phát hiện điểm này khi đọc lại code. Slide cũ không giải thích nên dễ bị hỏi.
- "từ khóa" đổi thành "từ khóa tìm kiếm", theo góp ý của thầy.
- "In dạng chữ" đổi thành "In dạng văn bản".
- Thêm câu chốt: "Cột cuối là cách sửa mà output của công cụ cần chỉ cho tester". Câu này dẫn sang slide "Tester cần output như thế nào" ở phần 3.

**Cần hiểu cột "Code an toàn phải":**
- **SQL:** dùng dấu `?`, như dòng 160.
- **XSS:** thay `dangerouslySetInnerHTML` bằng `{user.name}`. React tự escape: `<script>` hiện ra thành chữ thường chứ không chạy.
- **`Home.jsx:71`:** server trả về `err.message` của database trong HTML, nên chỉ được hiện một thông báo chung.
- Các mã `SEC-04`, `SEC-05` và `FR-05`, `FR-18` là mã yêu cầu trong đặc tả EShop. Slide dùng chúng để cho thấy cách sửa lấy từ yêu cầu chứ không tự nghĩ ra.

**Nói:**
> "Với mỗi chỗ còn lại, nhóm tra đặc tả EShop để biết code đúng phải viết thế nào. Cột cuối chính là cách sửa mà công cụ cần chỉ ra cho tester."

**Đã bỏ:** câu "Semgrep thay cho việc lọc bằng mắt…". Lúc này chưa chọn công cụ, nhắc tên Semgrep sẽ bị ngược mạch. Ý này sẽ chuyển sang slide "Tester cần output như thế nào" ở phần 3.

Phần 3 tiếp theo gồm thêm slide mới "Tester cần output như thế nào", sửa slide Tiêu chí (ghi tên đầy đủ của paper P1, P10 dưới bảng, bỏ "slide 69 và 71") và slide Chọn công cụ. An có muốn làm tiếp phần 3 không?

## Prompt 15 — 19:14 28/11/2026

```text
sau slide 21 chèn thêm 1 slide có ảnh ví dụ chi tiết : 1 lỗi SQL 144 và 1 lỗi HTML và 131. kèm theo vài giải thích như slide 22
```

**Claude:**

Mình sẽ dựng 2 ảnh code mới từ file thật: `server.js` 125–131 và `App.jsx:27`. Ảnh dòng 144 đã có sẵn.

Mình đã chèn slide mới **"Xem kỹ: Hai chỗ có lỗi và một chỗ an toàn"** ngay sau slide 21. Deck giờ có **93 slide**, slide "Viết thế nào thì an toàn?" dời xuống 23. Đã chụp lại để kiểm: vừa khung. Vẫn chưa commit.

## Nội dung slide 22 mới

Slide có 3 ảnh code thật, mỗi ảnh kèm một câu giải thích:

**1. SQL, có lỗi** (`server.js` 142–145, dùng lại ảnh của slide 19)
- Dòng 142: `searchQuery` lấy từ `?search=` mà người dùng gửi lên.
- Dòng 144: `${searchQuery}` ghép thẳng vào câu SQL.
- Dòng 145: `db.all(query, [], ...)`. Mảng tham số **rỗng**, tức là không có giá trị nào được gửi riêng, toàn bộ đã nằm sẵn trong chuỗi.
- Gõ `' OR '1'='1` là sửa được điều kiện.

**2. HTML, có lỗi** (`App.jsx:27`, ảnh mới `inj_html_27.png`)
- `<span dangerouslySetInnerHTML={{ __html: `Chào, ${user.name}` }} />`
- Tên người dùng lấy từ database được in như HTML. Đặt tên là `<img src=x onerror=alert(1)>` thì mỗi lần trang hiện tên, trình duyệt tạo thẻ `img`. Ảnh `x` không tải được nên `onerror` chạy script. Đó là **Stored XSS**.
- Ví dụ dùng `<img onerror>` chứ không dùng `<script>`, vì `innerHTML` **không chạy** thẻ `<script>` chèn vào, còn thuộc tính `onerror` thì chạy. Nếu thầy hỏi "sao không dùng `<script>`" thì trả lời như vậy.

**3. Dòng 131, an toàn** (`server.js` 124–131, ảnh mới `inj_code_131.png`)
- Câu SQL cũng được nối thêm bằng `+=`, nên khi lọc ở slide 21 nó bị giữ lại.
- Nhưng các đoạn nối thêm (`", role = ?"`, `" WHERE id = ?"`) đều là **chuỗi cố định có dấu `?`**. Giá trị `role` và `req.user.id` đi riêng trong mảng `params`, nên người dùng không sửa được câu lệnh.
- Bài học: **nối chuỗi chưa chắc là lỗi**. Phải xem thứ được nối là chuỗi cố định hay là dữ liệu người dùng.

## Mạch slide 21 → 22 → 23
- **Slide 21:** lọc theo cách viết, từ 40 chỗ còn 6 chỗ cần xem kỹ.
- **Slide 22 (mới):** xem kỹ từng chỗ, có chỗ là lỗi thật (144, 27), có chỗ an toàn (131).
- **Slide 23:** với 5 chỗ có lỗi, tra đặc tả để biết cách sửa.

Câu dẫn ở slide 23 hiện đang nhắc lại chuyện dòng 131 an toàn. Giờ slide 22 đã giải thích rồi nên câu đó bị trùng. Mình nên rút câu dẫn slide 23 lại thành: "Với 5 chỗ có lỗi, tra đặc tả EShop:". An có đồng ý không?

**Nói khi trình bày slide 22:**
> "Xem kỹ ba chỗ tiêu biểu. Dòng 144 ghép thẳng từ khóa tìm kiếm vào câu SQL, có lỗi. Dòng 27 in tên người dùng như HTML, đặt tên có thẻ img với onerror là script chạy, có lỗi. Dòng 131 cũng nối chuỗi, nhưng chỉ nối đoạn cố định có dấu chấm hỏi, giá trị gửi riêng, nên an toàn. Vì vậy 6 chỗ còn 5 chỗ có lỗi."

## Prompt 16 — 19:20 28/11/2026

```text
- thêm tên file trong các ảnh ví dụ của slide 19, 22
- slide 22 chia ví dụ ra cho rõ, nhìn vào rối không biết ảnh nào của lỗi nào
- Tôi nghĩ nên để câu giải thích "Injection (A05): Dữ liệu người dùng..." slide 17 sang slide 16
```

**Claude:**

Ảnh đã có thanh tên file ở trên. Slide 22 cũ nhồi 3 ví dụ vào một trang nên rối. Mình tách thành 2 slide, mỗi ví dụ nằm trong một khung riêng có tiêu đề:

Slide 17 bị xuống dòng ở tiêu đề vì "Nội dung" dài hơn "Chữ". Mình rút gọn tiêu đề một chút:

Mình đã sửa xong cả 3 ý. Đã chụp lại slide 16, 17, 19, 22, 23, 24 để kiểm: không có chữ tràn khung. Deck giờ có **94 slide**, vẫn chưa commit.

## 1. Thêm tên file vào ảnh code (slide 19, 22, 23)
- Mỗi ảnh code giờ có một thanh tiêu đề ghi đường dẫn file, giống tab trong editor:
  - `eshop-sut/backend/server.js`
  - `eshop-sut/frontend-web/src/App.jsx`
- Mình dựng lại 4 ảnh từ code thật: `inj_code_144.png`, `inj_code_160.png`, `inj_code_131.png`, `inj_html_27.png`.

## 2. Tách slide ví dụ thành 2 slide

**Slide 22: "Xem kỹ: Hai ví dụ có lỗi"**
- Có 2 khung viền đỏ, mỗi khung gồm tiêu đề, ảnh code và lời giải thích ngay bên dưới:
  - **Ví dụ 1: SQL injection ở `server.js:144`**
  - **Ví dụ 2: Stored XSS ở `App.jsx:27`**

**Slide 23: "Xem kỹ: Nối chuỗi nhưng vẫn an toàn"**
- Ảnh `server.js` 124–131 ở bên trái, khung xanh **"Ví dụ 3: `server.js:131` an toàn"** ở bên phải.
- Câu chốt cuối slide: "Nối chuỗi chưa chắc là lỗi. Phải xem thứ được nối là chuỗi cố định hay dữ liệu người dùng. Sau khi xem kỹ, 6 chỗ còn **5** chỗ có lỗi."

Màu khung giúp nhìn là biết ngay: **đỏ là có lỗi, xanh là an toàn**.

**Slide 24 ("Viết thế nào thì an toàn?"):** câu dẫn rút lại thành "Với 5 chỗ có lỗi, tra đặc tả EShop…", vì slide 23 đã giải thích dòng 131.

## 3. Chuyển định nghĩa Injection sang slide 16
- Slide 16 (bìa chương): dòng phụ dưới chữ "Injection" giờ là định nghĩa đầy đủ: "**Injection** (A05): Dữ liệu người dùng nhập bị ghép vào câu lệnh, rồi được chạy như một phần của lệnh. Trên EShop có hai dạng: SQL injection và XSS."
- Slide 17: bỏ câu định nghĩa đó, chỉ giữ định nghĩa SQL injection và ví dụ. Tiêu đề rút lại thành "…thành một phần câu SQL" để không bị xuống dòng.

## Thứ tự hiện tại của phần Cách tiếp cận

| Slide | Nội dung |
| --- | --- |
| 20 | Điểm bắt đầu: liệt kê 40 chỗ |
| 21 | Lọc theo cách viết: còn 6 chỗ |
| 22 | Xem kỹ: 2 ví dụ có lỗi (144, 27) |
| 23 | Xem kỹ: 131 nối chuỗi nhưng an toàn, nên còn 5 chỗ có lỗi |
| 24 | Viết thế nào thì an toàn (5 chỗ) |

Bước tiếp theo là phần 3: thêm slide "Tester cần output như thế nào", rồi sửa slide Tiêu chí và slide Chọn công cụ.

## Prompt 17 — 19:28 28/11/2026

```text
- Ghép nội dung 17, 18 lại thành 1 slide
- slide 21: thay "câu SQL nối thêm từng đoan" thành "câu SQL nối thêm chuỗi", "chạy câu SQL tạo ở dòng 144" thành "câu SQL chứa biến" cho ngắn gọn và dễ hiểu
```

**Claude:**

Mình đã gộp slide 17 và 18 và sửa chữ ở slide 21 cũ. Deck giờ có **93 slide**, nên slide "Từ 40 chỗ" cũ (21) giờ là slide **20**, các slide sau cũng lùi 1 số. Mình đã chụp lại 2 slide này để kiểm, cả hai vừa khung. Vẫn chưa commit.

## Slide 17 (đường chính): "Hai dạng Injection trên EShop: SQL injection và XSS"
Slide chia 2 cột:

| Cột trái: SQL injection (CWE-89) | Cột phải: XSS (CWE-79) |
| --- | --- |
| Định nghĩa | Định nghĩa |
| **Ví dụ trên EShop:** ô tìm kiếm `server.js:144`, gõ `' OR '1'='1` là trả về cả 5 sản phẩm | **Reflected XSS:** mã độc nằm trong link. Có nhãn "Ví dụ ngoài EShop" (link `?q=<script>…`) |
| | **Stored XSS:** mã độc lưu vào database. **Ví dụ trên EShop:** `App.jsx:27`, `App.jsx:801` |

Mình bỏ bớt vài chi tiết cho vừa một slide:
- câu "hoặc đọc thêm bảng khác";
- câu "Nạn nhân chỉ cần bấm link";
- câu SQL đầy đủ `WHERE name LIKE`, giờ rút gọn thành `... LIKE '%' OR '1'='1%'`.

Khi trình bày, nên đi từ trái sang phải. Nói SQL injection trước, rồi XSS, rồi phân biệt 2 dạng XSS theo đường đi của mã độc: một bên nằm trong link, một bên được lưu vào database.

## Slide 20 (trước là 21): "Từ 40 chỗ tới những chỗ cần xem"
- `server.js:131` (câu SQL nối thêm từng đoạn) → **(câu SQL nối thêm chuỗi)**
- `server.js:145` (chạy câu SQL tạo ở dòng 144) → **(câu SQL chứa biến)**

## Thứ tự chương hiện tại

| Slide | Nội dung |
| --- | --- |
| 16 | Bìa và định nghĩa Injection |
| 17 | SQL injection và XSS |
| 18 | Dấu hiệu (dòng 144 và 160) |
| 19 | Điểm bắt đầu: liệt kê 40 chỗ |
| 20 | Từ 40 chỗ còn 6 |
| 21 | Xem kỹ: 2 ví dụ có lỗi |
| 22 | Xem kỹ: dòng 131 an toàn, nên còn 5 |
| 23 | Viết thế nào thì an toàn |
| 24–25 | Tiêu chí, Chọn công cụ (phần 3) |

Nếu ổn thì mình làm tiếp phần 3.

## Prompt 18 — 19:31 28/11/2026

```text
slide 17 giờ xấu quá. trình bày như cũ chỉ là nối nội dung vào thôi
```

**Claude:**

Chữ trong khung ví dụ vẫn to hơn các phần khác, mình chỉnh lại cho đều:

Mình đã trả slide 17 về kiểu trình bày cũ, chỉ nối nội dung 2 slide lại với nhau. Đã chụp lại để kiểm: vừa khung. Vẫn chưa commit.

Slide 17 giờ có tiêu đề **"SQL injection và XSS"**, đọc từ trên xuống:
1. Câu định nghĩa SQL injection (CWE-89).
2. Khung xanh "Ví dụ trên EShop: Ô tìm kiếm sản phẩm (`server.js:144`)", giữ nguyên như slide 17 cũ.
3. Câu định nghĩa XSS (CWE-79).
4. Bảng Reflected XSS / Stored XSS, giữ nguyên như slide 18 cũ.

Để vừa một trang, mình giảm cỡ chữ: câu dẫn còn 22px, bảng còn 19px. Mình cũng bỏ câu "Nạn nhân chỉ cần bấm link" ở dòng Reflected XSS.

Nếu ổn thì mình làm tiếp phần 3: thêm slide "Tester cần output như thế nào", rồi sửa slide Tiêu chí và slide Chọn công cụ.

## Prompt 19 — 19:35 28/11/2026

```text
slide 17: trích câu gây lỗi luôn và giải thích ngắn. reflected XSS thì trích một ví dụ rõ ràng hơn và kèm nguồn
```

**Claude:**

Mình sẽ tìm một ví dụ Reflected XSS có nguồn rõ ràng. Kiểm trang PortSwigger và OWASP:

Mình dùng ví dụ của PortSwigger vì có đủ URL và HTML server trả về, dễ hiểu nhất.

Dòng code ở ô Stored XSS bị xuống dòng giữa chừng. Mình rút gọn chỉ còn phần gây lỗi:

Slide 17 đã sửa xong. Mình đã chụp lại để kiểm: vừa khung, không có chữ tràn. Vẫn chưa commit.

## Đã thêm

**1. SQL injection: trích dòng code gây lỗi** (trong khung xanh)
- Dòng code: `` `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'` ``
- Giải thích: "Từ khóa tìm kiếm được ghép thẳng vào câu SQL. Gõ `' OR '1'='1` thì câu thành `... LIKE '%' OR '1'='1%'`: điều kiện luôn đúng, trả về cả 5 sản phẩm."

**2. Reflected XSS: ví dụ mới, có nguồn**
- Lấy từ trang [PortSwigger, Reflected XSS](https://portswigger.net/web-security/cross-site-scripting/reflected) (Web Security Academy, trang học bảo mật web uy tín).
- Link: `/search?term=<script>...</script>`
- Server trả về `<p>You searched for: <script>...</script></p>`, nên script chạy trên máy người bấm link.
- Mình đã cho đọc trực tiếp trang PortSwigger, ví dụ chép đúng như trong trang, chỉ rút gọn phần trong `<script>` thành `...`.

**3. Stored XSS: trích dòng code gây lỗi**
- `App.jsx:27`: `dangerouslySetInnerHTML={{ __html: `Chào, ${user.name}` }}`
- Giải thích: "Tên người dùng được in như HTML." Vẫn nhắc `App.jsx:801` (địa chỉ giao hàng ở trang admin).

## Cách giải thích ví dụ Reflected XSS
- Trang tìm kiếm bình thường: gõ `gift` thì server trả về `<p>You searched for: gift</p>`.
- Server **in lại nguyên văn** chữ trong URL, không lọc. Kẻ tấn công thay `gift` bằng `<script>...</script>`, gửi link cho nạn nhân.
- Nạn nhân bấm link thì trang trả về có chứa thẻ `<script>`, trình duyệt của nạn nhân chạy nó.
- Không có gì được lưu lại, nên gọi là "phản chiếu": mã độc đi vào trong request rồi dội ngược ra ở response.

**Khác với Stored XSS:**
- Mã độc nằm sẵn trong database, ví dụ trong tên người dùng.
- Ai mở trang cũng bị, không cần bấm link nào.

Nếu ổn thì mình làm tiếp phần 3.

## Prompt 20 — 19:42 28/11/2026

```text
làm tiếp phần 3
```

**Claude:**

Ảnh finding chưa có dòng tên file, mà đây là một trong những thứ tester cần. Mình xem lại frame gốc:

Frame gốc có dòng tên file `eshop-sut/backend/server.js` ở phía trên. Mình ghép dòng đó vào trên ảnh finding, rồi thêm slide mới và sửa 2 slide còn lại:

Chữ chú thích bị lỗi font tiếng Việt và còn sót con trỏ chuột. Mình sửa lại:

Vẫn còn một vệt nhỏ của con trỏ. Mình thử các frame khác, xem có frame nào không có con trỏ:

Ảnh đã sạch. Giờ mình thêm slide mới và sửa slide Tiêu chí:

Chú thích dưới bảng slide 25 hơi to, sát chân trang. Mình chỉnh cỡ chữ, rồi ghi rõ ở slide 26 rằng Semgrep chưa đáp ứng tiêu chí 3 và 4:

Slide "Giới hạn" không nói về chuyện theo dữ liệu qua nhiều file, nên mình bỏ phần "(phần Giới hạn)" để tránh trỏ sai chỗ:

Phần 3 đã xong. Mình đã chụp lại slide 24–26 để kiểm: vừa khung. Deck giờ có **94 slide**, vẫn chưa commit.

## Slide 24 (mới, đường chính): "Tester cần output như thế nào?"
Slide này trả lời góp ý "quy trình bị ngược": đặt yêu cầu cho output **trước** khi chọn công cụ.

- **Ảnh:** một finding thật của Semgrep cho dòng 144, cắt từ clip quay. Mình ghép thêm dòng tên file `eshop-sut/backend/server.js`, vốn nằm phía trên trong terminal, có ghi chú "… (các finding khác trong file)". Con trỏ chuột trong frame cũng đã được xóa.
- **Bảng 5 yêu cầu**, mỗi yêu cầu chỉ ra chỗ tương ứng trong ảnh:

| # | Output phải có | Trong ví dụ |
| --- | --- | --- |
| 1 | Đúng file và dòng | `server.js`, dòng 144 và đoạn code |
| 2 | Loại lỗi và mức độ | tên rule `eshop-sqli-template-string`, mức `Blocking` |
| 3 | Vì sao nguy hiểm | *User input reaches the query unparameterised → SQL injection* |
| 4 | Cách sửa | *Use a parameterised query with `?` placeholders* |
| 5 | Chạy lại được | một lệnh quét, có lỗi thì trả mã thoát `1` |

**Cần hiểu:**
- **`Blocking`:** mức nghiêm trọng của finding. Có finding mức này thì lệnh quét trả về mã thoát `1`, CI coi như thất bại và chặn merge.
- **Mã thoát (exit code):** `0` là ổn, khác `0` là có vấn đề. Clip của An có cảnh `echo $?` ra `1`.
- **Câu 3 và câu 4:** đây là phần `message` mà nhóm tự viết trong rule. Cột "Code an toàn phải" ở slide 23 chính là nội dung của câu 4.

**Nói:**
> "Trước khi chọn công cụ, nhóm đặt yêu cầu cho output. Tester cần biết lỗi ở file nào, dòng nào, loại gì, vì sao nguy hiểm, sửa thế nào, và chạy lại được mỗi khi code đổi. Đây là một output đúng yêu cầu. Công cụ cho ra nó sẽ được chọn ngay sau đây."

## Slide 25: Tiêu chí chọn công cụ
- Câu dẫn đổi thành "Để ra được output như trên, công cụ phải…", nối với slide 24.
- "XSS lưu trữ" đổi thành "Stored XSS".
- **Thêm tên đầy đủ của 2 bài báo dưới bảng:**
  - [P1] *Splendor: Static Detection of Stored XSS in Modern Web Applications*, ISSTA 2023
  - [P10] *Efficient Static Vulnerability Analysis for JavaScript with Multiversion Dependency Graphs* (Graph.js), PLDI 2024
- Bỏ "slide 69 và 71", thay bằng "Chi tiết: phần Tài liệu tham khảo".

## Slide 26: Chọn công cụ
- Dòng Semgrep thêm ý "output có file, dòng, cách sửa", nối với slide 24.
- **Thêm chú thích dưới bảng:** "Tiêu chí 3, 4: Semgrep bản miễn phí chỉ theo dữ liệu trong từng hàm, không qua nhiều file, nên nhóm bù bằng đọc code và kiểm thử trên app."
  - Câu này do mình thêm, vì slide cũ ghi "Đủ tiêu chí 1, 2, 5" mà không nói gì về tiêu chí 3, 4. Thầy rất dễ hỏi "còn 3, 4 thì sao?".
  - Cách trả lời: Stored XSS cần nối chỗ lưu (API cập nhật tên) với chỗ hiển thị (`App.jsx:27`), hai chỗ này nằm ở 2 file khác nhau. Semgrep bản miễn phí không nối được, nên nhóm tìm chỗ hiển thị bằng rule, rồi tự đọc code và chạy PoC trên app để xác nhận.
  - Mình nói điều này theo hiểu biết về Semgrep (bản miễn phí chỉ phân tích trong một hàm, bản Pro mới theo dữ liệu qua nhiều hàm và nhiều file). Lần này mình chưa mở lại tài liệu Semgrep để kiểm. Nếu An muốn chắc chắn, mình sẽ tra tài liệu trước khi chốt.

## Thứ tự chương hiện tại

| Slide | Nội dung |
| --- | --- |
| 16–18 | Lỗi là gì |
| 19–23 | Cách tiếp cận |
| 24–26 | Output tester cần, Tiêu chí, Chọn công cụ |
| 27… | Semgrep, Cài, Quét… (phần 4) |

Phần 4 tiếp theo là các slide Semgrep hoạt động thế nào, Cài đặt, Quét bằng ruleset OWASP, và Vì sao ruleset bỏ sót dòng 144. An có muốn làm tiếp không?

## Prompt 21 — 20:13 28/11/2026

```text
"một lệnh quét, có lỗi thì trả mã thoát 1" là sao, giải thích lại
```

**Claude:**

Câu này nói về yêu cầu thứ 5: **chạy lại được mỗi khi code đổi**. Ý gồm 2 phần.

## 1. "Một lệnh quét"
Toàn bộ việc kiểm tra gói gọn trong **một dòng lệnh**, ví dụ:

```bash
semgrep --config scripts/semgrep_eshop_rules.yaml eshop-sut/
```

Mỗi khi ai sửa code, chỉ cần gõ lại đúng lệnh này là quét lại toàn bộ. Không phải đọc lại 40 chỗ bằng mắt như ở slide "Từ 40 chỗ".

## 2. "Có lỗi thì trả mã thoát 1"
- Chương trình nào chạy xong cũng trả về một con số gọi là **mã thoát** (exit code), để máy khác biết kết quả:
  - `0`: chạy xong, **không có vấn đề**.
  - Khác `0` (ở đây là `1`): **có vấn đề**.
- Người đọc terminal thì nhìn chữ. Nhưng **máy** (ví dụ GitHub Actions, tức CI) không đọc chữ, nó chỉ nhìn mã thoát:
  - Semgrep tìm thấy finding mức `Blocking` thì trả về `1`. CI thấy `1` thì báo **thất bại** (dấu ✗ đỏ) và chặn merge code.
  - Không có finding thì trả về `0`, CI báo **thành công** (dấu ✓ xanh).
- Trong clip của An có cảnh này:
  - Sau lần quét có `Findings: 20 (20 blocking)`, An gõ `echo $?`. `$?` là mã thoát của lệnh vừa chạy, và kết quả ra `1`.
  - Ảnh `inj_exit1.png` chụp đúng cảnh đó.

## Vì sao tester cần điều này
Nếu lỗi bị sửa rồi mà sau này có người viết lại code `${...}` vào câu SQL, CI sẽ tự chạy lệnh quét, nhận mã `1` và **tự chặn** lại. Tester không phải nhớ để kiểm tay mỗi lần.

## Đề xuất sửa chữ trên slide cho dễ hiểu
Câu hiện tại khá khó hiểu với người mới. Mình đề xuất đổi ô đó thành:

> Gõ lại **một lệnh** là quét lại. Có lỗi thì lệnh **báo thất bại** (mã thoát `1`), nên CI tự chặn được.

An có muốn mình đổi thành câu này không?

## Prompt 22 — 20:17 28/11/2026

```text
Gõ lại một lệnh là quét lại. Có lỗi thì lệnh báo thất bại exit code 1), nên CI tự chặn được.
Làm tiếp phần 4
```

**Claude:**

Mình đã sửa xong các slide của phần 4. Còn một chỉnh nhỏ: ảnh kết quả quét ở slide 29 hơi nhỏ, mình phóng to cho dễ đọc.

Phần 4 đã sửa xong. Mình đã chụp lại từng slide để kiểm: vừa khung. Vẫn chưa commit.

## Slide 24: Đổi câu ở ô số 5
"Gõ lại **một lệnh** là quét lại. Có lỗi thì lệnh báo thất bại (exit code `1`), nên CI tự chặn được."

## Slide 27: Semgrep so từng đoạn code với các mẫu nguy hiểm
**Đã sửa:** thêm câu cuối "Rule có sẵn lấy từ đâu và tự viết rule thế nào: Xem các slide sau." Câu này dẫn sang phần 5.

**Cần hiểu 3 khái niệm:**
- **Rule:** một mẫu code nguy hiểm, kèm lời khuyên cách sửa (`message`).
- **Ruleset:** nhiều rule gom lại thành một bộ, ví dụ `p/owasp-top-ten`.
- **Finding:** một chỗ trong code khớp với rule. Đây là output mà tester đọc, như ảnh ở slide 24.

**Nói:**
> "Semgrep đọc mã nguồn và so từng đoạn code với các rule. Chỗ nào khớp thì báo thành một finding, có file, dòng và lời khuyên."

## Slide 28: Cài Semgrep bằng Docker (giữ nguyên)
- `docker pull semgrep/semgrep:1.180.0`: tải image có sẵn Semgrep, không phải cài Python.
- Lệnh thứ 2 kiểm tra phiên bản.
- Ghi rõ số phiên bản `1.180.0` để lần sau chạy lại ra đúng kết quả như cũ.

## Slide 29: Quét EShop bằng bộ rule OWASP có sẵn
**Đã sửa:** phóng to ảnh Scan Summary (cao 140px → 190px) cho dễ đọc.

**Cần hiểu lệnh quét:**
- `-v "$PWD:/src"`: đưa thư mục repo vào trong container.
- `--config p/owasp-top-ten`: dùng ruleset OWASP trên Registry.
- 3 thư mục cuối là phạm vi quét: backend và 2 frontend.
- **Kết quả:** 75 rule, 50 file, 3 finding. Cả 3 là cùng một khóa JWT viết cứng, **không có Injection nào**.

## Slide 30: Vì sao bộ rule OWASP không thấy lỗi ở dòng 144?
**Đã sửa:**
- Câu dẫn ghi rõ "Lỗi SQL injection ở ô tìm kiếm sản phẩm (`server.js:144`) không có trong 3 finding".
- Thêm ảnh code dòng 142–145, có tên file.
- Số "1 / 13" ghi thêm "(chỉ `p/expressjs`)". Mình đã kiểm lại trong file triage W05 của Ngọc: rule bắt được là `javascript.express.security.injection.tainted-sql-string`.

**Cần hiểu 3 con số:**
- **0 / 7:** trong 7 lỗi A05 và A10 nhóm biết là có thật, ruleset OWASP không tìm ra lỗi nào.
- **1 / 13:** nhóm thử 13 ruleset công khai, chỉ `p/expressjs` bắt được dòng 144.
- **0 / 13:** không ruleset nào báo 4 chỗ `dangerouslySetInnerHTML`.

**Ý chính:** Semgrep chỉ thấy mẫu mà nó có rule. Tên ruleset có chữ "OWASP" không có nghĩa là nó bắt được mọi lỗi OWASP. Vì vậy nhóm phải tự viết rule (phần 5).

**Nói:**
> "Quét bằng ruleset OWASP ra 3 finding, nhưng không có lỗi SQL injection ở dòng 144. Nhóm thử 13 ruleset công khai, chỉ một bộ bắt được dòng này, và không bộ nào bắt được 4 chỗ XSS. Vì vậy nhóm tự viết rule."

## Phần 5 tiếp theo: Rule
- Thêm slide mới "Rule có sẵn là gì, lấy ở đâu, dùng thế nào", dùng ảnh Registry An đã chụp.
- Thêm slide mới "Cấu trúc một rule" và "Tùy chỉnh rule" (chỉ giải thích, không có ví dụ chi tiết).
- Sửa các slide Rule của nhóm, Output, Kiểm thử rule (giải thích nhãn `ruleid` / `ok`).

Mình làm tiếp phần 5 nhé?

## Prompt 23 — 20:29 28/11/2026

```text
làm tiếp phần 5
```

**Claude:**

Đã đọc xong nội dung. Giờ mình xem lại các ảnh sẽ dùng cho phần 5:

Mình phát hiện ảnh `inj_exit1.png` lộ tên máy (`ASUS@LAPTOP-…`). Mình sẽ cắt bỏ dòng đó trước khi dùng. Sau đó dựng các slide của phần 5.

Dòng `echo $?` ra `1` đúng là sau lệnh quét có `--error`, khớp với clip. Giờ mình dựng các slide phần 5:

Lệnh bash bị lỗi dấu nháy. Mình ghi script ra file rồi chạy:

Bash đã làm sai các dấu `\` trong heredoc. Mình ghi script bằng Write cho chắc:

Ảnh rule ở slide 32 hơi nhỏ. Mình bỏ dòng chú thích dưới ảnh, chuyển thông tin đó xuống ghi chú cuối slide, và phóng to ảnh:

Vẫn bị tràn. Mình chuyển sang bố cục 2 cột: ảnh bên trái, bảng bên phải.

Phần 5 đã xong. Mình đã chụp lại từng slide để kiểm: không còn tràn chữ. Deck giờ có **98 slide**, vẫn chưa commit.

## Ảnh: đã xóa thông tin cá nhân
Ảnh `inj_exit1.png` có dòng prompt lộ tên máy (`ASUS@LAPTOP-…`). Mình đã cắt bỏ dòng đó, chỉ giữ kết quả quét và `echo $?` → `1`.

## Thứ tự phần Rule (slide 31–37)

| Slide | Nội dung | Đường chính |
| --- | --- | --- |
| 31 | **Mới:** Rule có sẵn: là gì, lấy ở đâu, dùng thế nào | ✓ |
| 32 | **Mới:** Một rule gồm những phần nào | ✓ |
| 33 | Rule của nhóm (Demo 3), đã sửa | ✓ |
| 34 | **Mới:** Tùy chỉnh rule có sẵn (chỉ liệt kê các bước) | |
| 35 | Output của Semgrep, giờ dùng ảnh thật | |
| 36 | Kiểm thử rule (Data-driven), có giải thích nhãn | |
| 37 | **Tách ra:** Record & Playback, Checkpoints | |

## Slide 31: Rule có sẵn
Slide này trả lời đúng 3 câu thầy hỏi:
- **Là gì:** rule do Semgrep và cộng đồng viết sẵn. Mỗi rule là một đoạn YAML, cùng dạng với rule nhóm tự viết. Nhiều rule gom lại thành ruleset.
- **Là file hay đường dẫn:** dùng được cả hai cách với `--config`:
  - tên trên Registry, ví dụ `p/owasp-top-ten`;
  - đường dẫn tới file YAML trên máy, ví dụ `scripts/semgrep_eshop_rules.yaml`.
- **Cài đặt thế nào:** không cần cài. Mỗi lần quét, Semgrep tự tải ruleset từ Registry, nên máy phải có mạng.
- **Ảnh Registry An chụp:** ruleset có 2360 rule, trong đó 1800 rule là Pro (phải đăng nhập). Bản miễn phí còn **560** rule, đúng bằng dòng "560 Code rules" lúc nhóm quét. Trong 560 rule đó, chỉ **75** rule hợp với ngôn ngữ của EShop được chạy, khớp với "75 rule" ở slide 29.

## Slide 32: Một rule gồm những phần nào
Bên trái là ảnh rule XSS của nhóm, bên phải là bảng giải thích từng phần.

| Phần | Ý nghĩa | Cách giải thích |
| --- | --- | --- |
| `id` | Tên rule | Hiện trong output, ví dụ `eshop-xss-dangerously-set-innerhtml` |
| `severity: ERROR` | Mức độ | Trong output hiện là `Blocking` |
| `message` | Lời khuyên cho tester | Chính là đoạn chữ tiếng Anh trong finding |
| `pattern` | Mẫu cần tìm | Viết giống code thật |
| `pattern-either` | Khớp một trong các mẫu | Dòng 55 là thẻ tự đóng `<span ... />`, dòng 56 là thẻ có nội dung `<td ...>...</td>` |
| `pattern-not` | Loại trường hợp an toàn | Nếu `__html` là chuỗi viết sẵn thì người dùng không sửa được, nên không báo |

**Hai ký hiệu cần nắm:**
- `$X` (metavariable): khớp với **bất kỳ** giá trị nào, ví dụ `user.name`, `search`, `errorHtml`.
- `...` (ellipsis): bỏ qua mọi thứ ở giữa, ví dụ các thuộc tính khác của thẻ như `className`.

**Nói:**
> "Một rule có tên, ngôn ngữ, mức độ, lời khuyên và mẫu cần tìm. Mẫu viết giống code thật, $X khớp với bất kỳ giá trị nào. pattern-not loại trường hợp an toàn, ở đây là khi nội dung là chuỗi cố định."

## Slide 33: Rule của nhóm (Demo 3)
- Thay khối chữ bằng ảnh rule SQLi (dòng 20–33), có cả `message`.
- **Giải thích regex ở dòng 33:** tìm một chuỗi nằm trong dấu backtick, có chứa `SELECT`, `INSERT`, `UPDATE` hoặc `DELETE`, và có `${`. Đó chính là "câu SQL có ghép biến" như dòng 144.
- **Vì sao rule SQL dùng regex còn rule XSS dùng pattern:** câu SQL nằm **trong một chuỗi**. Semgrep coi cả chuỗi là một giá trị, khó viết mẫu khớp vào bên trong, nên dùng regex (tìm theo chữ) là đơn giản nhất.
- Kết quả: **1 + 4 + 15 = 20 finding**. Rule thứ 3 (gửi lỗi SQL về client) thuộc A10.

## Slide 34: Tùy chỉnh rule có sẵn
- Chỉ có 5 bước, không có ví dụ, đúng như An dặn:
  1. Lấy YAML của rule.
  2. Sửa mẫu cho hợp với dự án.
  3. Thêm `pattern-not`.
  4. Sửa `severity` và `message`.
  5. Chạy `semgrep --test`.
- Câu chốt: "Rule của nhóm đi đúng các bước này, chỉ khác là viết mới thay vì sửa rule có sẵn."

## Slide 35: Output
Thay khối chữ bằng ảnh finding thật của dòng 144, cùng ảnh đã dùng ở slide 24 "Tester cần output như thế nào". Câu chốt nhắc lại rằng output đủ 4 yêu cầu của tester.

## Slide 36: Kiểm thử rule (thầy hỏi "nhãn là gì")
- **Nhãn** là một dòng comment đặt **ngay trên** dòng code mẫu, nói trước rule phải làm gì với dòng đó:
  - `// ruleid: <tên rule>`: dòng dưới **phải** bị bắt. Không bắt là **bỏ sót** (false negative).
  - `// ok: <tên rule>`: dòng dưới **không được** bị bắt. Bắt là **báo nhầm** (false positive).
- `semgrep --test` chạy rule trên file mẫu rồi so với từng nhãn. Khớp cả 2 thì ra `2/2: All tests passed`.
- Tên kỹ thuật **Data-driven** vì bộ dữ liệu (các dòng code mẫu có nhãn) quyết định bài test. Muốn thêm ca test thì chỉ cần thêm dòng mẫu và nhãn, không phải sửa lệnh.

**Nói:**
> "Rule cũng là code nên cũng phải test. Nhãn ruleid nghĩa là dòng dưới phải bị bắt, nhãn ok nghĩa là không được bắt. semgrep --test kiểm cả hai, ra 2/2."

## Slide 37: Record & Playback, Checkpoints
- **Record & Playback:** rule lưu trong file, phiên bản Semgrep được cố định, nên lần nào chạy lại cũng ra đúng kết quả cũ.
- **Checkpoints:** thêm `--error` thì có finding là exit code `1`, CI dựa vào đó để chặn merge. Ảnh thật cho thấy `echo $?` ra `1`.
- **Đã sửa:** lệnh trên slide cũ chỉ quét `backend`, nhưng ảnh ra 20 finding trên 25 file, tức là đã quét cả 3 thư mục. Mình sửa lệnh cho khớp với ảnh.

## Phần 6 tiếp theo
Phần cuối gồm các slide PoC, kết quả SQLi, XSS, Sửa, Giới hạn, Best practice, và slide A10 (78 cũ). Việc chính:
- thay output dạng chữ bằng ảnh PoC;
- ghi rõ Stored XSS;
- thêm định nghĩa A10.

Mình làm tiếp phần 6 nhé?

## Prompt 24 — 21:11 28/11/2026

```text
Giải thích lỗi A05 và A10 trong slide 30 là gì
27 - bỏ câu "Rule có sẵn lấy từ đâu và tự viết rule thế nào: Xem các slide sau"
31 - bỏ ngày chụp trong chú thích của ảnh
31, 32 - đưa lên sau 27
34 - Giải thích tại sao phải viết mới thay vì sửa rule có sẵn
```

**Claude:**

7 lỗi được ghi trong `admin/weekly/W04/23120017/semgrep_triage.md`. Giờ mình sửa các slide:

Mình đã sửa xong 4 slide và chụp lại để kiểm: vừa khung. Vẫn chưa commit.

## Đã sửa
- **Slide 27:** bỏ câu "Rule có sẵn lấy từ đâu và tự viết rule thế nào: Xem các slide sau".
- **Rule có sẵn:** bỏ ngày chụp khỏi chú thích ảnh.
- **Đổi thứ tự:** 2 slide "Rule có sẵn" và "Một rule gồm những phần nào" chuyển lên ngay sau slide 27.

  | Slide | Nội dung |
  | --- | --- |
  | 27 | Semgrep so từng đoạn code với các mẫu nguy hiểm |
  | **28** | **Rule có sẵn: là gì, lấy ở đâu, dùng thế nào** |
  | **29** | **Một rule gồm những phần nào** |
  | 30–31 | Cài Semgrep, Quét bằng ruleset OWASP |
  | **32** | Vì sao ruleset OWASP không thấy dòng 144 (slide 30 cũ) |
  | 33–37 | Rule của nhóm, Tùy chỉnh, Output, Kiểm thử… |

  Mạch mới: hiểu rule, ruleset là gì trước, rồi mới quét bằng ruleset có sẵn. Khi quét thấy thiếu lỗi thì tự viết rule.
- **Slide 34 (Tùy chỉnh):** thay câu chốt bằng khung "Vì sao nhóm viết rule mới thay vì sửa rule có sẵn?", gồm 2 lý do:
  1. **XSS (4 chỗ) và lỗi SQL gửi về client:** trong 13 ruleset công khai không có rule nào bắt được, nên không có rule gần đúng để sửa.
  2. **SQL injection:** mẫu lỗi của EShop đơn giản (câu SQL có `${...}`). Viết mới chỉ cần một dòng mẫu, nhóm hiểu rõ và tự test được.

  Nếu thầy hỏi "`p/expressjs` đã bắt được dòng 144, sao không dùng luôn?", An trả lời:
  - Ruleset đó chỉ bắt được 1 trong 5 chỗ lỗi.
  - Dùng cả bộ thì kéo theo nhiều rule không liên quan.
  - Rule tự viết cho đúng 5 chỗ thì gọn hơn, và rule nào cũng có test.

## Giải thích "0 / 7 lỗi A05 và A10" (giờ là slide 32)
**7 lỗi** là các lỗi thuộc phần của An trong danh sách lỗi gộp của nhóm (`docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md`). Kết quả đối chiếu nằm trong file triage W04 của An: `admin/weekly/W04/23120017/semgrep_triage.md`.

**A05 Injection (4 lỗi):**

| STT | Lỗi | Chỗ trong code |
| --- | --- | --- |
| 23 | SQL injection ở ô tìm kiếm sản phẩm | `server.js:144` |
| 24 | XSS qua từ khóa tìm kiếm | `Home.jsx:64` |
| 25 | Stored XSS qua tên người dùng | `App.jsx:27` |
| 26 | Stored XSS qua địa chỉ giao hàng (hiện ở trang admin) | admin `App.jsx:801` |

**A10 Mishandling of Exceptional Conditions** (app xử lý tình huống lỗi sai cách), **3 lỗi:**

| STT | Lỗi | Nghĩa là |
| --- | --- | --- |
| 59 | Lộ thông báo lỗi SQL | `server.js:149` gửi nguyên `err.message` của database về trình duyệt. Kẻ tấn công đọc được tên bảng, cấu trúc câu SQL. Trang còn in chuỗi này như HTML (`Home.jsx:71`) |
| 60 | Import sản phẩm dở dang | `server.js:199–241` ghi từng dòng, không có transaction. Dòng lỗi bị bỏ qua, các dòng còn lại vẫn được ghi. Dữ liệu chỉ nhập được một nửa |
| 61 | Bỏ qua lỗi truy vấn | 14 callback nhận `err` nhưng không kiểm tra, cứ thế trả kết quả. Truy vấn lỗi thì app trả dữ liệu rỗng, hoặc bị crash (dòng 390–391) |

Lỗi STT 62 (sản phẩm không tồn tại vẫn trả HTTP 200) có trong danh sách, nhưng bảng gộp ghi "chưa đủ căn cứ coi là lỗ hổng", nên không tính vào 7.

**Ý nghĩa "0 / 7":** quét bằng `p/owasp-top-ten` thì không bắt được lỗi nào trong 7 lỗi này. Tức là có 7 false negative. 3 finding mà ruleset báo đều là khóa JWT viết cứng, thuộc phần lỗi khác.

**Liên hệ với rule của nhóm (slide 33):**
- Rule nhóm bắt được 5 chỗ A05: STT 23 (dòng 144) và 4 chỗ `dangerouslySetInnerHTML` (STT 24–26 và chỗ in lỗi ở `Home.jsx:71`).
- Rule thứ 3 bắt 15 chỗ thuộc STT 59 (gửi lỗi SQL về client).
- STT 60 và 61 là lỗi logic (thiếu transaction, quên kiểm `err`). Rule theo mẫu khó bắt được, nên nhóm tìm bằng cách đọc code. Phần này sẽ nói ở slide A10 trong phần 6.

**Nói:**
> "7 lỗi là 4 lỗi Injection và 3 lỗi xử lý tình huống lỗi trong phần của em. Ruleset OWASP không bắt được lỗi nào trong 7 lỗi đó."

Nếu ổn thì mình làm tiếp phần 6.

## Prompt 25 — 21:18 28/11/2026

```text
bỏ phần giải thích nhóm viết rule mới trong slide 34. Làm tiếp phần 6
```

**Claude:**

Đã bỏ khung đó. Giờ mình xem ảnh PoC và slide A10:

Mình đang chụp lại các slide của phần 6 để kiểm có bị tràn không.

Các slide 38–41 và slide A10 (85) đều vừa khung. Còn slide Best practice, theo kế hoạch cần thêm ý "bắt đầu từ output tester cần":

Đánh số từ 0 trông lạ, mình đánh lại thành 1–6:

Phần 6 đã xong, khung giải thích ở slide 34 cũng đã bỏ. Mình đã chụp lại các slide để kiểm: tất cả vừa khung. Deck có **98 slide**, vẫn chưa commit.

## Slide 38: Gửi payload thật (Demo 5: PoC)
**Đã sửa:** bước 3 dùng ảnh output thật của `poc_injection.py` thay cho khối chữ. Ảnh gồm 2 ca:
- **SQLi-2:** gõ một dấu `'`, server trả về `SQLITE_ERROR` (HTTP 500).
- **SQLi-3:** dùng UNION để lấy 2 dòng email, mật khẩu và vai trò từ bảng `users`.

**Cần hiểu:**
- **PoC** (Proof of Concept) là chạy thử tấn công thật, để chứng minh lỗi khai thác được chứ không chỉ là cảnh báo.
- Mỗi ca có một dòng `CHECKPOINT`, là điều kiện tự động kiểm tra, ví dụ "body có chứa lỗi SQLite". Cả 5 ca đều `PASS`.
- Mật khẩu `Admin123!` trong ảnh là dữ liệu mẫu của app thử nghiệm, slide cũ cũng đã có.

## Slide 39: Một dấu nháy biến ô tìm kiếm thành cửa vào database
**Đã sửa:**
- "chữ người dùng gõ" đổi thành "nội dung người dùng gõ".
- Thêm định nghĩa **UNION**: ghép thêm kết quả của một câu `SELECT` khác. Ở đây bảng `users` bị ghép vào danh sách sản phẩm.

**Giải thích payload UNION:**
- `zzz'` đóng chuỗi tìm kiếm. `zzz` không khớp sản phẩm nào, nên phần sản phẩm ra rỗng.
- `UNION SELECT id, email || '|' || password || '|' || role, 0, ... FROM users`: lấy email, mật khẩu, vai trò nối lại bằng `|`, đặt vào cột `name`.
- `--` là comment trong SQL, nó vô hiệu hóa phần `%'` còn thừa phía sau.

## Slide 40: Stored XSS
**Đã sửa:**
- Tiêu đề ghi rõ **Stored XSS**.
- Câu dẫn giải thích luồng: tên được lưu vào database, mỗi lần `App.jsx:27` in tên thì script chạy.
- Giải thích **self-XSS**: tên chỉ hiện cho chính người đặt tên, nên PoC này chỉ tấn công được chính mình. Ngược lại, địa chỉ giao hàng (`App.jsx:801`) hiện cho admin, nên script chạy trên máy admin. Đó mới là Stored XSS tấn công người khác.
- Nếu thầy hỏi "self-XSS thì có nguy hiểm không?":
  > "Bản thân nó ít nguy hiểm, nhưng chứng minh được chỗ in HTML là lỗi thật. Cùng kiểu lỗi đó ở trang admin thì nguy hiểm thật."

## Slide 41: Sửa và kiểm lại
**Đã sửa:** "Chữ người dùng" đổi thành "Nội dung người dùng gõ".

**Cần hiểu:**
- Bản sửa: `LIKE '%' || ? || '%'`, trong đó `||` là phép nối chuỗi trong SQLite. Dấu `?` đứng ngoài dấu nháy nên được thay bằng giá trị gửi riêng.
- Lỗi AI hay mắc: viết `'%?%'`. Khi đó `?` nằm **trong** chuỗi, nên chỉ là ký tự `?` bình thường, không được thay bằng giá trị.

## Slide 42: Giới hạn
Giữ nguyên. Các con số trên slide là kết quả quét Semgrep chung của nhóm, không riêng Injection:
- 9 finding đúng nhưng chỉ đến từ 3 gốc lỗi.
- Rule báo sai vị trí khóa JWT.
- Báo nhầm timing attack ở `token == null`.

## Slide 43: Best practice
**Đã sửa:** thêm ý đầu tiên "**1. Bắt đầu từ output tester cần**: đặt yêu cầu cho output trước, rồi mới chọn và cấu hình công cụ". Ý này khớp với góp ý "quy trình bị ngược". Các ý sau được đánh số lại 2–6.

## Slide 85 (slide 78 cũ): A10
**Đã sửa:**
- Thêm định nghĩa: "**A10** (Mishandling of Exceptional Conditions): app xử lý tình huống lỗi sai cách, như lộ chi tiết lỗi, bỏ qua lỗi, hoặc dừng giữa chừng để dữ liệu dở dang."
- Bước 1 có thêm ảnh response `SQLITE_ERROR` thật, cắt từ output PoC.

**3 bước ứng với 3 lỗi A10 đã giải thích ở slide 32:**

| Bước | Lỗi |
| --- | --- |
| 1 | STT 59: lộ lỗi SQL |
| 2 | STT 61: 14 callback bỏ qua `err` |
| 3 | STT 60: import không có transaction |

## Còn lại
- **Gắn đường chính (class `main`):** các slide đang `main` là 17, Output tester cần, Tiêu chí, Chọn công cụ, Rule có sẵn, Cấu trúc rule, Rule nhóm, Kết quả SQLi, Best practice. Mình sẽ đối chiếu lại với mục 6 của kế hoạch.
- **Xuất PDF và PPTX** rồi kiểm lần cuối cả chương.
- **Commit:** chờ An cho phép. Gồm file HTML và các ảnh `inj_*.png` mới.

An xem lại cả chương (slide 16–43 và 85) trên trình duyệt. Nếu ổn, mình sẽ đối chiếu đường chính và xuất PDF.

## Prompt 26 — 21:38 28/11/2026

```text
Giải thích cho tôi chạy PoC là gì, viết file như thế nào. A05 và A10 trong slide 32 là gì
41 - thêm ảnh App.jsx: 27 cho người xem dễ hiểu. Bỏ câu App.jsx:801 đi nếu không cần. Stored XSS thì sao, tôi chưa hiểu tiêu đề của slide này
42 - Lỗi AI hay mắc là trong lúc mình làm hả. bỏ câu đó
```

**Claude:**

Đã rõ nguồn gốc câu về lỗi của AI (xem giải thích bên dưới). Giờ mình sửa 2 slide:

Mình đã sửa 2 slide. An đánh số 41/42, còn trong file của mình là slide **40** và **41**. Đã chụp lại để kiểm: vừa khung. Vẫn chưa commit.

## Slide 40: Stored XSS
- **Tiêu đề mới:** "Stored XSS: Tên có script, trang in tên thì script chạy".
  - Tiêu đề cũ "Cùng một gốc lỗi…" muốn nói rằng XSS và SQL injection cùng một gốc: nội dung người dùng bị coi như lệnh. Nhưng cách viết đó khó hiểu, nên mình bỏ.
- **Nội dung chia 2 bước:**
  1. Đăng ký tài khoản có tên chứa script. Tên được lưu vào database.
  2. Đăng nhập. Trang in lời chào bằng HTML thô (ảnh `App.jsx:27`), nên trình duyệt chạy script nằm trong tên.
- Sau đó là ảnh kết quả: banner đỏ, script đọc được token đăng nhập.
- Đã bỏ câu về `App.jsx:801`. Chỉ giữ 1 câu về self-XSS.

**Vì sao gọi là "Stored":** mã độc được **lưu** vào database (trong cột `name`). Nó không nằm trong link như Reflected XSS. Mỗi lần trang lấy tên từ database ra in, script lại chạy.

**Vì sao gọi là "self-XSS":** lời chào "Chào, tên" chỉ hiện cho chính người đang đăng nhập. Người đặt tên độc chỉ tự tấn công được chính mình.

## Slide 41: Sửa và kiểm lại
Đã bỏ câu về lỗi của AI.

**Câu đó có phải lỗi trong lúc nhóm làm không? Không.** Câu này lấy từ file `scripts/poc_fix_comparison.md` (W05). Mục "Fix AI thường đề xuất" trong file đó ghi rằng **có AI** viết `LIKE '%?%'`. Đây là nhận xét chung khi so các cách sửa của AI, không phải lỗi xảy ra trong code của nhóm. Bỏ là đúng, vì không có bằng chứng cụ thể.

## Chạy PoC là gì
- **PoC (Proof of Concept)** là "bằng chứng khái niệm": gửi tấn công thật vào app đang chạy, để chứng minh lỗi **khai thác được**.
- Semgrep chỉ đọc code và nói "chỗ này có vẻ nguy hiểm". PoC trả lời câu hỏi "tấn công thật thì có ra dữ liệu không".
- PoC chỉ chạy trên `localhost`, với app EShop cố ý có lỗi do môn học cung cấp.

**Cách chạy (slide 38):**
1. `node database.js`: tạo lại database mẫu, để lần nào chạy cũng cùng dữ liệu.
2. `node server.js`: chạy backend ở `http://localhost:3000`.
3. Mở terminal khác, chạy `python scripts/poc_injection.py`. Script gửi request tới backend và in kết quả từng ca.

## File `scripts/poc_injection.py` được viết thế nào
File chỉ dùng thư viện có sẵn của Python (`urllib`), không cần `pip install`. Gồm 4 phần:

**1. Hàm gửi request:** `http_get(...)` và `http_post_json(...)`. Gửi GET/POST tới API và trả về `(mã HTTP, nội dung)`. Gặp lỗi 500 vẫn lấy nội dung, vì ca SQLi-2 cần đọc thông báo lỗi.

**2. Bảng ca kiểm thử `CASES` (Data-driven).** Mỗi ca là một dòng dữ liệu, không phải code riêng:
```python
{"id": "SQLi-1", "desc": "Boolean injection ' OR '1'='1 ...",
 "method": "GET", "path": "/api/products",
 "params": {"search": "' OR '1'='1"},
 "check": chk_boolean}
```

| Ca | Gửi gì | Mong đợi |
| --- | --- | --- |
| SQLi-0 | `iPhone` (ca đối chứng) | 1 sản phẩm |
| SQLi-1 | `' OR '1'='1` | Cả bảng sản phẩm |
| SQLi-2 | `'` | HTTP 500 và `SQLITE_ERROR` (lỗi A10, STT 59) |
| SQLi-3 | `zzz' UNION SELECT ... FROM users --` | Lộ email, mật khẩu, vai trò |
| XSS-1 | Đăng ký tên `<img src=x onerror=...>`, rồi đăng nhập | Server trả tên nguyên văn, không escape |

**3. Hàm kiểm tra (Checkpoints):** mỗi ca có một hàm `chk_...` trả về PASS/FAIL. Ví dụ:
```python
def chk_error_leak(status, body):
    leaked = status == 500 and "SQLITE_ERROR" in body
```
Có ca FAIL thì script trả exit code khác 0, giống `--error` của Semgrep.

**4. Vòng chạy (Record & Playback):** `run_case` lần lượt gửi lại đúng các request cố định, in `GET ...`, `response: ...`, `CHECKPOINT: PASS/FAIL`, rồi in tổng `5/5 checkpoints passed`. Có thể ghi log ra file bằng `--out`.

PoC áp dụng đủ 3 kỹ thuật bắt buộc của môn (Record & Playback, Data-driven, Checkpoints), giống phần Semgrep.

**Riêng banner đỏ ở slide 40:** đó là ảnh chụp **trình duyệt**, không phải output của script. Script chỉ kiểm được server trả tên nguyên văn (ca XSS-1). Việc script thật sự chạy thì phải mở trình duyệt mới thấy.

## A05 và A10 ở slide 32 là gì
Đây là mã nhóm lỗi trong **OWASP Top 10 bản 2025**, danh sách 10 nhóm lỗ hổng web phổ biến nhất:
- **A05:2025 Injection:** dữ liệu người dùng bị ghép vào câu lệnh rồi chạy như lệnh. Gồm SQL injection và XSS.
- **A10:2025 Mishandling of Exceptional Conditions:** app xử lý tình huống lỗi sai cách. Ví dụ: lộ chi tiết lỗi cho người dùng, bỏ qua lỗi, hoặc dừng giữa chừng để dữ liệu dở dang.

Phân công của An là A05 và A10. Con số "0 / 7" nghĩa là: trong **7 lỗi thuộc 2 nhóm này** trên EShop, ruleset OWASP không bắt được lỗi nào.
- **4 lỗi A05:**
  - SQL injection ô tìm kiếm (`server.js:144`);
  - XSS qua từ khóa tìm kiếm (`Home.jsx:64`);
  - Stored XSS qua tên (`App.jsx:27`);
  - Stored XSS qua địa chỉ giao hàng (`App.jsx:801`).
- **3 lỗi A10:**
  - lộ lỗi SQL (`server.js:149`);
  - import không có transaction (`server.js:199–241`);
  - 14 callback bỏ qua `err`.

Nếu An thấy ổn, bước tiếp theo là đối chiếu các slide đường chính và xuất PDF.

## Prompt 27 — 21:50 28/11/2026

```text
38 - thay từ "Ca" bằng "Case". Giải thích lại slide này cho tôi
```

**Claude:**

Slide 38 đã đổi "ca" thành "case", kể cả chữ mô tả ẩn (alt) của ảnh. Mình đã chụp lại để kiểm: vừa khung. Vẫn chưa commit.

## Giải thích slide 38: "Gửi payload thật để chắc chắn lỗi khai thác được"

### Ý chính
Semgrep chỉ **đọc code** và báo "dòng 144 có vẻ nguy hiểm". Đó mới là nghi ngờ. Slide này là bước **chứng minh**: gửi tấn công thật (payload) vào EShop đang chạy, xem có lấy được dữ liệu không. Kicker ghi "Demo 5: Xác nhận bằng PoC".

**Payload** là nội dung tấn công gửi lên server, ví dụ `' OR '1'='1`.

### Bước 1: Tạo lại dữ liệu và chạy backend
```
cd eshop-sut/backend && node database.js && node server.js
```
- `node database.js`: xóa database cũ và tạo lại dữ liệu mẫu (5 sản phẩm, tài khoản admin…). Lần nào chạy cũng bắt đầu từ **cùng một dữ liệu**, nên kết quả lặp lại được.
- `node server.js`: chạy backend ở `http://localhost:3000`. Terminal này phải để mở.

### Bước 2: Chạy PoC
```
python scripts/poc_injection.py
```
Mở terminal **thứ hai** ở thư mục gốc repo rồi chạy lệnh. Script tự gửi lần lượt 5 case tấn công tới backend.

### Bước 3: Đọc kết quả từng case
Mỗi case in ra 4 dòng theo cùng một khuôn:

| Dòng | Ý nghĩa |
| --- | --- |
| `[SQLi-2] #23/#59 ...` | Tên case, STT lỗi trong danh sách lỗi của nhóm, mô tả |
| `GET /api/products?search=...` | Request đã gửi, gồm cả payload |
| `response: ...` | Server trả về gì |
| `CHECKPOINT: PASS — ...` | Script tự kiểm tra kết quả có đúng như dự đoán không |

**Case SQLi-2: gửi một dấu nháy `'`** (lỗi #23 và #59)
- Dấu `'` làm câu SQL sai cú pháp. Server trả về **HTTP 500** kèm nguyên thông báo lỗi của database: `SQLITE_ERROR: unrecognized token`.
- Đây là lỗi **A10**: lộ chi tiết lỗi bên trong cho người ngoài. Kẻ tấn công biết ngay database là SQLite và câu SQL bị vỡ.
- Checkpoint: có HTTP 500 và có `SQLITE_ERROR` trong body = `True`, nên **PASS**.

**Case SQLi-3: dùng UNION lấy bảng người dùng** (lỗi #23)
- Payload: `zzz' UNION SELECT id, email || '|' || password || '|' || role, 0, 'pwned', '', 0 FROM users --`
  - `zzz'` đóng chuỗi tìm kiếm. Không có sản phẩm nào tên `zzz`, nên phần sản phẩm ra rỗng.
  - `UNION SELECT ... FROM users` ghép thêm dữ liệu từ bảng `users`. Email, mật khẩu và vai trò được nối bằng dấu `|`, rồi đặt vào cột `name`.
  - Câu SELECT ghép thêm phải có **đủ số cột** như bảng sản phẩm. Vì vậy mới có các giá trị giả như `0`, `'pwned'`, `''`.
  - `--` biến phần còn lại của câu SQL gốc thành comment.
- Response: danh sách "sản phẩm" có `name` là `admin@eshop.com|Admin123!|admin` và `test@eshop.com|Test1234!|user`.
- Checkpoint: lấy được **2 dòng** tài khoản, có cả mật khẩu admin, nên **PASS**.

**Ảnh chỉ có 2 case, 3 case kia ở đâu?** Script chạy 5 case, ảnh chỉ chụp 2 case quan trọng nhất. 3 case còn lại:
- **SQLi-0:** tìm `iPhone`, ra 1 sản phẩm. Đây là case **đối chứng**, để biết app chạy bình thường.
- **SQLi-1:** `' OR '1'='1`, ra cả 5 sản phẩm.
- **XSS-1:** đăng ký tên chứa `<img onerror=...>`, server trả tên nguyên văn, không escape.

Cuối output có dòng tổng `Total: 5/5 checkpoints passed`.

### Vì sao có "PASS" mà lại là xấu?
Checkpoint ở đây kiểm tra "**tấn công có thành công không**". PASS nghĩa là **lỗi có thật và khai thác được**. Sau khi sửa code (slide 41), chạy lại thì các case tấn công sẽ **FAIL**, nghĩa là tấn công không còn hiệu quả.

### Nói khi trình bày
> "Semgrep chỉ cho biết dòng nào đáng ngờ. Để chắc chắn, nhóm chạy PoC: tạo lại dữ liệu, chạy backend, rồi chạy script gửi 5 case tấn công. Ví dụ gửi một dấu nháy thì server lộ nguyên lỗi SQLite. Dùng UNION thì lấy được email và mật khẩu của admin. Cả 5 checkpoint đều PASS, nghĩa là lỗi khai thác được thật."

### Nếu thầy hỏi
- **"Mật khẩu hiện ra dạng chữ thường à?"** Đúng, EShop lưu mật khẩu không mã hóa. Đây là một lỗi khác (#15), thuộc phần của bạn khác trong nhóm. PoC chỉ thấy khi đi ngang qua.
- **"Chạy PoC trên hệ thống thật được không?"** Không. Chỉ chạy trên `localhost`, với EShop là app cố ý có lỗi do môn học cung cấp.

## Prompt 28 — 22:19 28/11/2026

```text
đánh giá lại slide phần của mình. Đã đủ tốt chưa
```

**Claude:**

Mình sẽ rà lại toàn bộ chương: chụp tất cả slide, rồi kiểm từ ngữ, số liệu và mạch trình bày.

## Nhìn chung: đã khá tốt, nhưng còn vài chỗ nên sửa trước khi chốt

Mình đã chụp lại toàn bộ chương (slide 16–43 và 85) để rà. Không slide nào bị tràn chữ.

### Các góp ý của thầy đã xử lý đủ

| Góp ý của thầy | Đã xử lý ở |
| --- | --- |
| Mỗi lỗi phải có định nghĩa và ví dụ; dùng tên Reflected/Stored XSS | Slide 17 (ví dụ Reflected XSS có nguồn PortSwigger) |
| Dòng 144 là lỗi gì, cần ảnh chụp | Slide 18, 21, 32: ảnh code thật, có tên file |
| Làm rõ "6 chỗ" | Slide 20–22, giải thích vì sao 6 chỗ còn 5 |
| "Từ khóa" → "từ khóa tìm kiếm" | Slide 23 |
| Quy trình bị ngược, tester cần output thế nào | Slide 24 đặt trước phần chọn công cụ |
| Ghi tên paper P1, P10 | Slide 25 |
| Rule có sẵn lấy ở đâu, cấu trúc rule, tùy chỉnh rule | Slide 28, 29, 34 |
| Nhãn là gì | Slide 36 |
| Bổ sung ảnh chụp thật | Có ở hầu hết các slide |

### Nên sửa (xếp theo mức quan trọng)

1. **Slide 27 "Semgrep so từng đoạn code…" chưa nằm trên đường chính.** Khi trình bày theo đường chính, người nghe đi từ "Chọn công cụ" sang thẳng "Rule có sẵn", mà chưa được nghe Semgrep là gì, rule hay finding là gì. Thầy dặn phải giải thích cho người mới, nên slide này cần nằm trên đường chính. Kế hoạch ban đầu cũng đã xếp nó vào (#11).

2. **Slide 42 "Giới hạn" đang nói về lỗi của phần khác.** Các câu "9 finding từ 3 gốc lỗi", "khóa ở dòng 5 đến 66", "timing attack" là kết quả quét khóa JWT và phân quyền, chương Injection không hề giải thích. Người nghe sẽ không hiểu. Mình đề xuất thay bằng giới hạn của chính phần Injection:
   - Ruleset OWASP bắt 0/7 lỗi (đã có).
   - Semgrep bản miễn phí không theo dữ liệu qua nhiều file. Nó chỉ thấy chỗ in HTML, không biết dữ liệu đó có đến từ người dùng hay không.
   - Rule SQL viết bằng regex có thể báo nhầm chuỗi có `${}` nhưng biến là hằng.
   - Lỗi A10 dạng logic (thiếu transaction, quên kiểm tra `err`) thì rule theo mẫu không bắt được.

   Câu "Sửa 3 chỗ gốc có ích hơn báo 9 cảnh báo" ở Best practice (ý 5) cũng dựa vào slide 42 cũ, nên cần đổi theo.

3. **Màu khung không nhất quán.** Slide 17 đặt ví dụ lỗi SQL trong khung **xanh**, trong khi slide 21 và 22 quy ước **đỏ là lỗi, xanh là an toàn**. Nên đổi khung ở slide 17 sang đỏ.

4. **Slide 32 "0 / 7" chưa cho biết 7 lỗi là những lỗi nào.** Thầy rất dễ hỏi. Nên thêm một dòng nhỏ: "7 lỗi: SQLi tìm kiếm, 3 chỗ XSS, lộ lỗi SQL, import dở dang, bỏ qua `err`".

5. **Slide 41 "Sửa" chưa có bằng chứng.** Câu "Chạy lại cùng các payload: 0 dòng trả về" không kèm ảnh hay output nào. Nếu có log chạy PoC sau khi sửa (file `poc_fix_comparison.md` của W05), nên thêm một ảnh nhỏ. Nếu không có thì nên ghi rõ nguồn.

### Lưu ý nhỏ, không bắt buộc
- **Slide 17 khá dày chữ** vì phải gộp 2 slide, chữ trong bảng nhỏ (17px). Không sửa cũng được, nhưng khi trình bày nên chỉ vào từng phần.
- **Ảnh dòng 144 xuất hiện 4 lần** (slide 18, 21, 32 và ảnh finding ở 24/35). Nhắc lại có chủ đích thì không sao, chỉ cần khi nói đừng giải thích lại từ đầu.
- **Câu chú thích ở slide 26** ("Semgrep bản miễn phí chỉ theo dữ liệu trong từng hàm…") mình viết theo hiểu biết, chưa tra lại tài liệu Semgrep. Nếu An muốn chắc chắn, mình sẽ kiểm lại.
- **Ảnh `inj_test_2of2.png` (slide 36)** còn một vệt con trỏ chuột nhỏ sau chữ "passed".

### Đường chính hiện tại
Gồm 9 slide: 17 → 24 → 25 → 26 → 28 → 29 → 33 → 39 → 43. Nếu thêm slide 27 theo ý 1 thì thành 10 slide.

Mình đề xuất sửa ý **1, 2, 3, 4**, xóa vệt con trỏ ở slide 36, rồi xuất PDF để An xem bản cuối. Ý 5 thì mình sẽ tìm log trong repo trước. An có muốn mình làm luôn không?

## Prompt 29 — 22:27 28/11/2026

```text
- kiểm tra lại thử Câu chú thích ở slide 26
- Sửa 1, 3, 5. Giải thích lại cho tôi 2, 4
```

**Claude:**

Câu chú thích slide 26 đúng theo tài liệu Semgrep. Giờ mình tìm bằng chứng cho câu "0 dòng" ở slide Sửa:

Mình đã sửa ý 1, 3, 5 và kiểm lại câu ở slide 26. Đã chụp lại các slide vừa sửa: vừa khung. Vẫn chưa commit.

## Câu chú thích slide 26: đúng
Tài liệu chính thức của Semgrep (trang "Perform cross-file analysis") viết:

> "Semgrep Community Edition (CE), can only analyze interactions within a single function, also known as intraprocedural analysis."

Theo cùng trang đó, phân tích qua nhiều hàm và qua nhiều file là tính năng của bản trả phí (Semgrep Code, Pro engine). Câu trên slide, "chỉ theo dữ liệu trong từng hàm, không qua nhiều file", đúng với tài liệu. Không cần sửa.

## Đã sửa
- **Ý 1:** slide 27 "Semgrep so từng đoạn code với các mẫu nguy hiểm" đã vào đường chính. Đường chính giờ có 10 slide: 17 → 24 → 25 → 26 → **27** → 28 → 29 → 33 → 39 → 43.
- **Ý 3:** khung ví dụ SQL injection ở slide 17 đổi sang **đỏ**, cùng quy ước với slide 21–22 (đỏ là lỗi, xanh là an toàn).
- **Ý 5:** slide 41 có thêm bằng chứng:
  - Bằng chứng gốc là một lần kiểm tay ngày 23/10, ghi trong `scripts/poc_fix_comparison.md`.
  - Hôm nay mình chạy lại đúng phép kiểm đó: chạy câu SQL cũ và câu đã sửa với cùng 3 input trên `database.sqlite`, chỉ đọc, không sửa code. Script tạm đã xóa sau khi chạy.
  - Kết quả giống hệt lần trước:

    | Input | Trước khi sửa | Sau khi sửa |
    | --- | --- | --- |
    | `iPhone` | 1 dòng | 1 dòng (tìm kiếm vẫn đúng) |
    | `' OR '1'='1` | 5 dòng | 0 dòng |
    | `zzz' UNION ...` | 2 dòng | 0 dòng |
  - Lưu ý: ảnh trên slide là **bảng dựng lại từ output thật**, không phải ảnh chụp terminal. Mình đã đổi nhãn sang tiếng Việt cho dễ đọc. Chú thích dưới ảnh ghi rõ ngày kiểm.

## Giải thích lại ý 2: slide 42 "Khi nào Semgrep khiến ta hiểu sai"
Bảng trên slide có 4 dòng:

| Dễ hiểu sai | Sự thật trên EShop | Thuộc phần nào |
| --- | --- | --- |
| "0 finding" là an toàn | Ruleset OWASP im lặng với 7 lỗi có thật | **Injection** (slide 32) ✓ |
| Nhiều finding là nhiều lỗi | 9 finding thật chỉ từ 3 gốc lỗi; 7 finding cùng một khóa | **Khóa JWT**, phần khác |
| Vị trí luôn đúng | Một rule báo khóa ở dòng 5 đến 66, khóa thật ở dòng 9 | **Khóa JWT**, phần khác |
| Đã báo là có lỗi | Báo timing attack ở `token == null` | **Xác thực**, phần khác |

**Vấn đề:** chỉ dòng đầu thuộc Injection. 3 dòng sau là kết quả khi nhóm quét Semgrep cho các lỗi khác (khóa JWT viết cứng, so sánh token). Chương Injection chưa nhắc tới "khóa" hay "timing attack" lần nào. Người nghe sẽ hỏi "khóa nào, dòng 9 của file nào?", và An phải giải thích phần không phải của mình.

**Đề xuất:** đổi 3 dòng sau thành giới hạn mà chính phần Injection gặp, có bằng chứng ngay trong chương:

| Dễ hiểu sai | Sự thật trên EShop |
| --- | --- |
| "0 finding" là an toàn | Ruleset OWASP im lặng với 7 lỗi có thật (giữ nguyên) |
| Semgrep biết dữ liệu đến từ đâu | Bản miễn phí chỉ xét trong một hàm. Rule XSS báo cả 4 chỗ in HTML, nhưng không biết chỗ nào thật sự nhận dữ liệu từ người dùng, nên phải tự đọc code |
| Rule đã bắt được thì đủ | 2 lỗi A10 (import thiếu transaction, quên kiểm `err`) là lỗi logic. Rule theo mẫu không bắt được, phải tìm bằng grep và đọc code (slide A10) |
| Finding là lỗi khai thác được | Dòng 131 nối chuỗi nhưng an toàn (slide 22). Phải mở code và chạy PoC mới chắc |

Nếu đổi slide 42 thì ý 5 ở Best practice ("Sửa 3 chỗ gốc có ích hơn báo 9 cảnh báo") cũng nên đổi theo, vì nó dựa vào con số 9 finding của khóa JWT.

## Giải thích lại ý 4: slide 32 "0 / 7"
Slide hiện chỉ ghi "**0 / 7** Lỗi A05 và A10 mà ruleset OWASP tìm ra". Người nghe không biết 7 lỗi đó là gì.

- **A05:** nhóm lỗi Injection (dữ liệu bị chạy như lệnh).
- **A10:** nhóm lỗi xử lý tình huống lỗi sai cách.

Cả hai là mã trong OWASP Top 10:2025. 7 lỗi là những lỗi thuộc 2 nhóm này mà nhóm đã tìm ra trên EShop:
- **4 lỗi A05:** SQL injection ô tìm kiếm, và 3 chỗ XSS (từ khóa tìm kiếm, tên người dùng, địa chỉ giao hàng).
- **3 lỗi A10:** lộ thông báo lỗi SQL, import sản phẩm dở dang, bỏ qua lỗi truy vấn.

Ruleset OWASP không báo lỗi nào trong 7 lỗi đó, nên là "0 / 7".

**Đề xuất:** thêm một dòng chữ nhỏ dưới con số trên slide 32: "7 lỗi: SQL injection tìm kiếm, 3 chỗ XSS (A05); lộ lỗi SQL, import dở dang, bỏ qua `err` (A10)". Thầy nhìn là hiểu ngay, An không phải giải thích miệng.

An có muốn mình sửa ý 2 và ý 4 theo các đề xuất này không?

## Prompt 30 — 22:45 28/11/2026

```text
bỏ ghi chú ngày trong slide 41. Sửa 2, 4. Mà tại sao lại là 13 Ruleset công khai
```

**Claude:**

Mình đã sửa xong. Đã chụp lại slide 32, 41, 42, 43: vừa khung. Vẫn chưa commit.

## Đã sửa
- **Slide 41:** bỏ ngày trong chú thích ảnh. Chú thích giờ là "Chạy câu SQL cũ và câu đã sửa với cùng 3 input".
- **Slide 32 (ý 4):** thêm một dòng dưới các con số: "**7 lỗi:** SQL injection ô tìm kiếm, 3 chỗ XSS (từ khóa tìm kiếm, tên người dùng, địa chỉ giao hàng) thuộc A05; lộ lỗi SQL, import dở dang, bỏ qua `err` thuộc A10."
- **Slide 42 (ý 2):** bảng giờ chỉ nói về giới hạn của phần Injection. Không còn các dòng về khóa JWT hay timing attack.

  | Dễ hiểu sai | Sự thật trên EShop |
  | --- | --- |
  | "0 finding" là an toàn | Ruleset OWASP im lặng với 7 lỗi có thật |
  | Semgrep biết dữ liệu đến từ đâu | Bản miễn phí chỉ xét trong một hàm, nên phải tự đọc code |
  | Rule đã bắt được thì đủ | 2 lỗi A10 dạng logic, rule không bắt được, phải dùng grep và đọc code |
  | Nối chuỗi là có lỗi | `server.js:131` nối chuỗi nhưng an toàn |

- **Slide 43:** ý 5 đổi thành "**Dùng thêm grep và đọc code cho lỗi logic**". Ý cũ ("Sửa 3 chỗ gốc… 9 cảnh báo") dựa trên số liệu khóa JWT, nên bỏ.

## Vì sao là 13 ruleset?
Con số này đến từ bài triage mở rộng ở W05 của Ngọc: `admin/weekly/W05/23120061/semgrep_extended_triage.md`, ngày 22/10.

- **Lý do làm:** lần quét W04 của An chỉ dùng `p/owasp-top-ten` và ra 0/7. Ngọc quét thêm để biết đó là giới hạn của **ruleset** hay của **Semgrep**.
- **Cách chọn:** Ngọc chọn các ruleset công khai trên Registry hợp với EShop. Đây là lựa chọn của nhóm, không phải toàn bộ Registry.
  - Ruleset chung: `p/default`, `p/security-audit`, `p/owasp-top-ten`.
  - Theo ngôn ngữ và framework EShop dùng: `p/javascript`, `p/nodejsscan`, `p/expressjs`, `p/react`, `p/eslint-plugin-security`.
  - Theo loại lỗi: `p/sql-injection`, `p/xss`, `p/jwt`, `p/secrets`, `p/insecure-transport`.
- **Cách chạy:** giống hệt lần quét của An (Semgrep 1.180.0, không đăng nhập, cùng 3 thư mục). Mỗi ruleset chạy riêng để biết ruleset nào bắt được gì.
- **Kết quả:**
  - Chỉ `p/expressjs` bắt được dòng 144 (nên mới có "1 / 13").
  - Không ruleset nào báo 4 chỗ `dangerouslySetInnerHTML` (nên "0 / 13").
  - Điều bất ngờ: `p/sql-injection` và `p/xss` đều ra **0 finding**. Log cho thấy các ruleset này gợi ý `semgrep login`, tức phần lớn rule của chúng là bản Pro, không đăng nhập thì không chạy được.

**Nếu thầy hỏi "sao không quét hết Registry?":**
> "Nhóm chọn 13 ruleset hợp với ngôn ngữ, framework và loại lỗi của EShop. Kết quả cho thấy ngay cả ruleset mang tên đúng loại lỗi như sql-injection hay xss cũng không bắt được, vì phần lớn rule của chúng cần bản Pro."

Một chi tiết nhỏ: ý 4 ở slide 43 vẫn còn chữ "**ca** phải bắt và **ca** không được bắt". Nếu An muốn thống nhất với slide 38 thì mình đổi thành "case".

## Prompt 31 — 23:00 28/11/2026

```text
có đổi thành case
7 lỗi trong slide 32 để xuống dưới cùng
```

**Claude:**

Mình đã sửa 2 chỗ. Đã chụp lại slide 32 để kiểm: vừa khung. Vẫn chưa commit.

- **Slide 43:** ý 4 giờ là "mỗi rule có **case** phải bắt và **case** không được bắt", thống nhất với slide 38.
- **Slide 32:** dòng "7 lỗi: …" đã chuyển xuống dưới cùng, sau câu chốt "Tên bộ rule có chữ OWASP…".

Còn 2 việc trước khi chốt:
1. Xóa vệt con trỏ chuột trong ảnh `inj_test_2of2.png` (slide 36).
2. Xuất PDF và PPTX của deck dự phòng để An xem bản cuối.

Sau đó An cho phép thì mình commit file HTML và các ảnh `inj_*.png` mới lên nhánh `an/slides-injection`.

## Prompt 32 — 23:02 28/11/2026

```text
xóa vệt con trỏ rồi xuất PDF. Có lỡ đụng tới phần thành viên khác không. Chiaw nhỏ commit, gửi commit mẫu trước cho tôi duyệt
```

**Claude:**

Đã xóa con trỏ. Giờ mình kiểm tra xem có đụng vào slide của thành viên khác không, bằng cách so từng slide với bản trên `HEAD`:

Chỉ có slide của An (chương Injection và slide A10) thay đổi. Nhưng phần nằm ngoài các slide cũng có khác biệt, mình kiểm tiếp:

Phần khác nhau ngoài slide chỉ là các dòng trống giữa những slide mới thêm. Vậy là **không đụng vào slide của thành viên khác**. Giờ mình xuất PDF:

Script báo slide 36, 41 và 85 có thể bị tràn khi in. Mình xem đúng các trang đó trong PDF:

Cả 3 trang đều hiện đủ chữ, nhưng dòng cuối nằm sát đường kẻ chân trang. Mình thu nhỏ ảnh một chút cho thoáng rồi xuất lại:

Lần này không còn slide nào tràn. Giờ mình chuẩn bị chia commit: kiểm tra ảnh nào thực sự được dùng, và xem kiểu message của các commit slide trước:

PDF đã xuất xong. Dưới đây là kết quả kiểm và đề xuất chia commit để An duyệt. **Chưa commit gì.**

## 1. Đã làm
- **Xóa vệt con trỏ** trong ảnh `inj_test_2of2.png` (slide 36).
- **Xuất PDF và PPTX** (98 slide) vào `slides/Seminar_Slides_backup_vi.pdf` và `.pptx`, ghi đè bản cũ.
  - Lần xuất đầu, script báo slide 36, 41, 85 sát chân trang. Mình thu nhỏ 3 ảnh, giảm cỡ chữ câu định nghĩa A10, rồi xuất lại.
  - Lần này script báo "**Không slide nào tràn khung**".

## 2. Có đụng tới phần thành viên khác không? **Không.**
Mình so từng slide giữa file hiện tại và bản trên `HEAD`:
- Chỉ các slide của chương **Injection** (16–43) và slide **A10** (85) thay đổi.
- Các slide của phần khác (Phân quyền, Nghiệp vụ, A09, SSRF, Tài liệu tham khảo…) **giống hệt** bản cũ.
- Phần nằm ngoài các slide chỉ khác ở mấy dòng trống giữa những slide mới thêm.

Lưu ý: **PDF và PPTX** là ảnh chụp của cả deck, nên số trang của các phần sau dời thêm 7. Ví dụ slide A10 từ 78 thành 85. Nội dung các phần đó không đổi.

## 3. Ảnh không dùng tới (sẽ không commit)
5 ảnh tạo ra trong lúc làm nhưng cuối cùng không dùng trên slide nào:
- `inj_code_server_141_163.png`
- `inj_finding_144.png` (đã thay bằng bản có tên file)
- `inj_summary_20.png`
- `inj_registry_search.png`
- `inj_playground_rule.png`

Mình để chúng ở máy, không commit. An muốn **xóa luôn** hay **giữ lại** để dùng sau?

## 4. Đề xuất chia commit (mẫu để duyệt)
Message theo đúng kiểu các commit `[slides]` trước đây của nhóm, bằng tiếng Anh, không có dòng Co-Authored-By.

Mỗi commit gồm phần HTML của một nhóm slide **và** các ảnh mà nhóm slide đó dùng. Mình sẽ dựng từng bước trung gian của file HTML, để commit nào mở ra xem cũng chạy được.

| # | Message | Slide | Ảnh đi kèm |
| --- | --- | --- | --- |
| 1 | `[slides] define SQL injection and XSS with EShop examples on slides 16-18 of the backup deck` | 16–18 | `inj_code_144`, `inj_code_160` |
| 2 | `[slides] move the Injection approach before the tool choice and add worked examples on slides 19-23 of the backup deck` | 19–23 | `inj_code_131`, `inj_html_27` |
| 3 | `[slides] add the tester output slide and name papers P1 and P10 on slides 24-26 of the backup deck` | 24–26 | `inj_finding_144_file` |
| 4 | `[slides] explain built-in rules, rule structure and rule tests on slides 27-37 of the backup deck` | 27–37 | `inj_registry_owasp`, `inj_rule_sqli`, `inj_rule_xss`, `inj_test_labels`, `inj_test_2of2`, `inj_exit1` |
| 5 | `[slides] add PoC and fix evidence to the Injection results and the A10 slide of the backup deck` | 38–43, 85 | `inj_poc_sqli`, `inj_fix_check`, `inj_sqlite_error` |
| 6 | `[slides] re-export the backup deck to PDF and PPTX` | toàn deck | |

**Ví dụ commit 1 có phần mô tả:**
```
[slides] define SQL injection and XSS with EShop examples on slides 16-18 of the backup deck

Put the Injection definition on the chapter cover, merge the SQL injection
and XSS slides into one with the vulnerable lines quoted, and show server.js
lines 144 and 160 as code images with file names.
```

An muốn:
- **(a)** chỉ dòng tiêu đề như các commit `[slides]` trước, hay **(b)** thêm phần mô tả như ví dụ trên?
- Có muốn đổi cách chia không? Ví dụ gộp 6 commit còn 3: HTML theo phần đầu, HTML theo phần sau, rồi bản xuất.

Sau khi An duyệt, mình chỉ commit trên máy. **Không push** cho tới khi An bảo.

## Prompt 33 — 23:08 28/11/2026

```text
(a), commit luôn ảnh, commit theo 6 commit đó rồi push. Soạn PR để tôi duyệt
```

**Claude:**

Mình hiểu "commit luôn ảnh" là commit cả 5 ảnh chưa dùng, mỗi ảnh đi theo commit của phần liên quan. Trước tiên mình lưu bản cuối của file HTML ra scratchpad, rồi dựng các bước trung gian:

Một số slide (ví dụ slide bìa) không có thẻ `<h2>`. Mình cho hàm `key` trả về chuỗi rỗng trong trường hợp đó:

Bản stage5 chỉ khác bản cuối đúng 1 dòng trống. Mình sẽ dùng stage5 làm bản commit cuối. Kiểm tra từng bước trung gian:

Mỗi bước trung gian đều dùng đúng các ảnh như kế hoạch. Giờ mình commit 6 commit:

6 commit đã tạo xong, cây làm việc sạch. Trước khi push, mình kiểm `main` trên remote có commit mới đụng vào deck dự phòng không:

Đã push. Mình xem PR #44 để soạn PR mới theo cùng kiểu:

Đã commit và push nhánh `an/slides-injection` lên GitHub. **Chưa mở PR**; dưới đây là bản nháp để An duyệt.

## 6 commit đã push
Message chỉ có dòng tiêu đề, không có dòng Co-Authored-By:

```
e0a70a5 [slides] define SQL injection and XSS with EShop examples on slides 16-18 of the backup deck
efdc519 [slides] move the Injection approach before the tool choice and add worked examples on slides 19-23 of the backup deck
7effd00 [slides] add the tester output slide and name papers P1 and P10 on slides 24-26 of the backup deck
0fd152d [slides] explain built-in rules, rule structure and rule tests on slides 27-37 of the backup deck
f62d954 [slides] add PoC and fix evidence to the Injection results and the A10 slide of the backup deck
f055d6e [slides] re-export the backup deck to PDF and PPTX
```

- Mỗi commit gồm phần HTML của một nhóm slide và các ảnh mà nhóm slide đó dùng. Mình dựng sẵn từng bước trung gian, nên mở bất kỳ commit nào ra xem thì deck vẫn chạy được.
- 5 ảnh chưa dùng cũng đã commit, đi kèm phần liên quan:
  - `inj_code_server_141_163.png` nằm trong commit 1.
  - `inj_finding_144`, `inj_summary_20`, `inj_registry_search`, `inj_playground_rule` nằm trong commit 4.
- Trước khi push, mình đã kiểm `origin/main`: không có commit mới nào kể từ khi tạo nhánh, nên không có xung đột.

## Bản nháp PR (tiếng Anh, theo kiểu PR #44)

**Title:**
```
[slides] rework the Injection chapter of the backup deck from the slide feedback
```

**Description:**
```
Rework of An's Injection chapter (slides 16-43) and the A10 slide (now 85) in
`slides/Seminar_Slides_backup_vi.html`, following the feedback from the trial
presentation. Only An's slides change; the other parts are identical.

- Each bug has a definition and an EShop example; XSS uses the names Reflected
  and Stored XSS. The Reflected XSS example is outside EShop and cites PortSwigger.
- The approach (list, filter 40 places to 6, read the code) now comes before the
  tool choice, followed by a new slide on the output a tester needs.
- New slides on built-in rules (Registry), the parts of a rule, customising a
  rule, and the test labels `ruleid` / `ok`.
- Code and terminal text replaced by images from the real files and the
  re-recorded clips, in `slides/img_html/inj_*.png`. No student ID, token or
  email in the images.
- Slide 25 names papers P1 and P10 instead of pointing to slide numbers.

The PDF and PPTX are re-exported (98 slides, no overflow reported). Pages after
the chapter move by 7. The main deck is not changed.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
```

Mô tả PR có kèm dòng "Generated with Claude Code" theo mặc định. Nhưng memory ghi rằng PR của An không có dòng Claude, nên khi tạo PR mình sẽ **bỏ dòng đó**.

An duyệt hoặc sửa nội dung trên, rồi bảo mình mở PR vào `main`.

## Prompt 34 — 23:15 28/11/2026

```text
rút ngắn des lại, bỏ Claude. trong commit bạn có kèm claude không
```

**Claude:**

**Commit không có Claude.** Mình đã kiểm cả 6 commit:
- Tác giả đều là Tran Thanh An.
- Message không có dòng `Co-Authored-By`, cũng không nhắc tới Claude hay Anthropic.

## Bản PR rút gọn

**Title:**
```
[slides] rework the Injection chapter of the backup deck from the slide feedback
```

**Description:**
```
Rework of An's Injection chapter (slides 16-43) and the A10 slide (now 85) in the backup deck, following the trial-presentation feedback. Other parts are unchanged.

- Definitions and EShop examples for each bug; Reflected and Stored XSS named.
- Approach moved before the tool choice; new slides on tester output, built-in rules, rule structure, customising rules and test labels.
- Code and terminal shown as images from the real files and clips (`slides/img_html/inj_*.png`).
- PDF and PPTX re-exported (98 slides); later pages move by 7.
```

Nếu An duyệt thì mình mở PR vào `main` với đúng nội dung này.

## Prompt 35 — 23:17 28/11/2026

```text
mở PR đi
```

**Claude:**

Mình đã mở PR **#46**: https://github.com/angquoc/eshop-security-t09-group05/pull/46

- Gộp nhánh `an/slides-injection` vào `main`, gồm 6 commit.
- Tiêu đề và mô tả đúng như bản rút gọn An đã duyệt, không có dòng nào về Claude.

PR đang chờ duyệt. Mình chưa làm thêm gì trên PR, kể cả merge.

## Prompt 36 — 13:22 29/11/2026 (kèm ảnh)

```text
slide này có sẵn nghĩa là sao vậy? Có sửa không? Không sửa mà thêm vào thì dễ bị hỏi vặn.
```

**Claude:**

## "Rule có sẵn" nghĩa là gì
Đây là rule do Semgrep và cộng đồng viết sẵn, đăng trên Semgrep Registry, giống các rule trong ruleset `p/owasp-top-ten` hay `p/expressjs` ở slide 28. "Tùy chỉnh rule có sẵn" nghĩa là lấy YAML của một rule đó về máy rồi sửa lại cho hợp với code của dự án.

## Nhóm có sửa rule có sẵn không? Không.
Nhóm **viết 3 rule mới** trong `scripts/semgrep_eshop_rules.yaml`, không lấy rule nào từ Registry về sửa. An nói đúng: slide này đang liệt kê 5 bước mà nhóm chưa làm, nên rất dễ bị hỏi vặn:
- "Nhóm đã sửa rule nào? Cho xem bản trước và sau."
- Bước 2 ghi `db.all`, `db.get`, `db.run`, nhưng rule SQL của nhóm không dựa vào các hàm đó. Rule tìm chuỗi SQL có `${`.

Slide này có mặt vì thầy dặn thêm "hướng dẫn customize rule", và An chốt chỉ cần giải thích, không cần ví dụ.

## Đề xuất: giữ các bước, nhưng nói thật nhóm đã làm gì
Thực ra rule nhóm tự viết đã đi qua 4 trong 5 bước. Mình đề xuất đổi slide thành bảng 2 cột, mỗi bước có bằng chứng trên các slide khác:

| Bước tùy chỉnh | Nhóm đã làm |
| --- | --- |
| 1. Lấy YAML của rule gần đúng trên Registry | **Không.** Không có rule công khai nào bắt được 4 chỗ XSS và lỗi gửi SQL về client, nên nhóm viết mới |
| 2. Sửa mẫu cho đúng cách viết code của dự án | Rule SQL tìm chuỗi có `SELECT` và `${`, đúng kiểu viết ở dòng 144 |
| 3. Thêm `pattern-not` cho trường hợp an toàn | Rule XSS bỏ qua `__html` là chuỗi cố định |
| 4. Sửa `severity` và `message` | `ERROR` và lời khuyên dùng dấu `?` |
| 5. Viết file test có nhãn, chạy `semgrep --test` | `2/2: All tests passed` |

Như vậy slide vẫn trả lời câu "customize rule thế nào". Không có chỗ nào nói quá việc nhóm đã làm, và mỗi dòng đều chỉ được sang một slide có bằng chứng.

**Nếu bị hỏi "sao không sửa rule có sẵn?":**
> "Với XSS và lỗi gửi SQL về client, 13 ruleset không có rule nào gần đúng để sửa. Mẫu lỗi của EShop lại đơn giản, nên viết mới ngắn hơn, nhưng vẫn đi đúng các bước tùy chỉnh này."

**Cách khác:** bỏ hẳn slide 34. Nhưng như vậy góp ý "hướng dẫn customize rule" của thầy sẽ không có slide nào trả lời.

An chọn cách nào? Nếu sửa, mình sẽ thêm **1 commit mới** vào nhánh `an/slides-injection`, xuất lại PDF và PPTX, rồi push. PR #46 sẽ tự cập nhật.

## Prompt 37 — 13:29 29/11/2026

```text
sửa cho tôi xem trước, không tự commit
```

**Claude:**

Mình đã sửa slide 34 trên máy để An xem trước. **Chưa commit, chưa xuất lại PDF.** Ảnh chụp thử cho thấy slide vừa khung.

## Slide 34 mới
- **Tiêu đề:** giữ nguyên "Tùy chỉnh một rule có sẵn cho dự án".
- **Câu dẫn:** "Khi rule có sẵn bỏ sót hoặc báo nhầm, sửa lại cho khớp cách viết code của dự án. Rule của nhóm đi qua các bước này như sau:"
- **Bảng:**

| Bước tùy chỉnh | Nhóm đã làm |
| --- | --- |
| 1. Lấy YAML của rule gần đúng trên Registry | **Không.** Trong 13 ruleset đã thử, không rule nào bắt được 4 chỗ XSS và lỗi gửi SQL về client, nên nhóm viết mới |
| 2. Sửa mẫu cho đúng cách viết code của dự án | Rule SQL tìm chuỗi có `SELECT` và `${`, đúng kiểu viết ở dòng 144 |
| 3. Thêm `pattern-not` cho trường hợp an toàn | Rule XSS bỏ qua `__html` là chuỗi cố định |
| 4. Sửa `severity` và `message` | `ERROR` và lời khuyên dùng dấu `?` |
| 5. Viết file test có nhãn, chạy `semgrep --test` | `2/2: All tests passed` |

Mình đã kiểm lại dòng 1 trong file triage W05 của Ngọc. Trong 13 finding của 13 ruleset, không có finding nào ở 4 chỗ XSS hay chỗ gửi lỗi SQL về client. Mình viết "trong 13 ruleset đã thử" chứ không viết "không có rule công khai nào", vì nhóm chưa thử toàn bộ Registry.

## Mỗi dòng đều có bằng chứng ở slide khác

| Dòng | Bằng chứng |
| --- | --- |
| 1 | Slide 32 (0 / 13 ruleset báo chỗ in HTML thô) |
| 2, 4 | Slide 33 (ảnh rule SQL, dòng 33 là mẫu, dòng 22–26 là `severity` và `message`) |
| 3 | Slide 29 (ảnh rule XSS, dòng 58 là `pattern-not`) |
| 5 | Slide 36 (ảnh `2/2: All tests passed`) |

**Nói khi trình bày:**
> "Đây là các bước tùy chỉnh một rule. Nhóm không có rule gần đúng để lấy về sửa, nên viết mới, nhưng vẫn đi qua các bước còn lại: viết mẫu theo cách code của EShop, loại trường hợp an toàn, đặt mức độ và lời khuyên, rồi test rule."

Nếu An đồng ý, mình sẽ:
1. xuất lại PDF và PPTX;
2. tạo 2 commit: `[slides] show what the group did for each rule customisation step on slide 34 of the backup deck` và `[slides] re-export the backup deck to PDF and PPTX`;
3. push lên nhánh, PR #46 sẽ tự cập nhật.

## Prompt 38 — 13:35 29/11/2026

```text
nhìn vào cột nhóm đã làm vẫn khó hiểu. đề xuất chỉnh lại hoặc đổi vị trí slide
```

**Claude:**

## Vì sao cột "Nhóm đã làm" khó hiểu
- Mỗi ô chỉ là một mảnh kỹ thuật (`${`, `__html`, `ERROR`, `2/2`). Người nghe phải tự nhớ lại slide 29 và slide 33 mới hiểu ô đó đang nói gì.
- Cột này **không nói được tác dụng** của bước. Ví dụ ô "Rule XSS bỏ qua `__html` là chuỗi cố định" không cho biết làm vậy để làm gì.

## Hai hướng sửa

**Hướng A: đổi vị trí.** Đưa slide 34 lên ngay sau slide 29 "Một rule gồm những phần nào", và chỉ để các bước hướng dẫn chung.
- Mạch đi thành: rule có sẵn là gì → rule gồm phần nào → tùy chỉnh rule có sẵn thế nào.
- Điểm yếu: đó vẫn là các bước nhóm chưa làm, nên vẫn có thể bị hỏi "nhóm đã sửa rule nào?". Khi đó phải chờ tới slide 33 mới trả lời được.

**Hướng B (mình đề xuất): giữ vị trí sau slide 33, viết lại cột phải bằng lời thường.**
- Slide 33 vừa cho xem rule của nhóm, nên ví dụ nằm ngay trong trí nhớ người nghe.
- Mỗi ô nói **làm gì và để làm gì**, không chỉ ghi ký hiệu.

Mình đã sửa thử theo hướng B để An xem:

Mình đã sửa thử slide 34 theo hướng B. Ảnh chụp cho thấy slide vừa khung. **Chưa commit.**

## Những gì đã đổi
- **Câu dẫn** nói rõ ngay từ đầu: "Nhóm không có rule gần đúng để sửa, nên viết mới, nhưng vẫn đi qua các bước còn lại." Người nghe biết luôn nhóm có sửa rule có sẵn hay không, thầy khỏi phải hỏi.
- **Cột phải** đổi tên thành "Trong rule của nhóm (slide trước)". Mỗi ô giờ nói nhóm làm gì và để làm gì:

| Bước tùy chỉnh | Trong rule của nhóm |
| --- | --- |
| 1. Lấy YAML của rule gần đúng | **Bỏ qua:** 13 ruleset đã thử không rule nào bắt được 4 chỗ XSS và lỗi gửi SQL về client |
| 2. Sửa mẫu cho đúng cách viết code | Mẫu tìm đúng kiểu lỗi của EShop: câu SQL ghép biến bằng `${...}` như dòng 144 |
| 3. Thêm `pattern-not` | Không báo chỗ in HTML là chữ viết sẵn, vì người dùng không sửa được, **để bớt báo nhầm** |
| 4. Sửa `severity` và `message` | Báo mức `Blocking`, kèm lời khuyên tester đọc được: dùng dấu `?` |
| 5. Viết file test, chạy `semgrep --test` | Một case lỗi phải bị bắt, một case an toàn không được bắt: đạt `2/2` |

Bản trước chỉ ghi ký hiệu như `__html`, `ERROR`. Bản này dùng đúng từ mà người nghe thấy trong output (`Blocking`) và giải thích tác dụng của từng bước.

**Nói khi trình bày:**
> "Muốn tùy chỉnh rule có sẵn thì đi 5 bước này. Nhóm không có rule gần đúng để lấy về, nên viết mới, nhưng vẫn làm đủ các bước sau: viết mẫu theo đúng kiểu lỗi của EShop, loại trường hợp an toàn, đặt mức Blocking kèm lời khuyên, rồi test rule đạt 2 trên 2."

## Nếu vẫn muốn đổi vị trí (hướng A)
Mình có thể chuyển slide này lên ngay sau slide 29 "Một rule gồm những phần nào". Khi đó cột phải phải bỏ, vì rule của nhóm chưa được giới thiệu tới chỗ đó. Mình vẫn nghiêng về **giữ vị trí hiện tại (B)**: ví dụ nằm ngay sau slide rule của nhóm, người nghe dễ nối hai slide với nhau hơn.

An thấy bản này ổn chưa? Nếu ổn, mình sẽ xuất lại PDF và PPTX rồi gửi An message của 2 commit để duyệt trước khi commit.

## Prompt 39 — 13:40 29/11/2026

```text
Đưa slide 34 lên trước slide 33
```

**Claude:**

Mình đã đổi chỗ 2 slide trên máy. Ảnh chụp cho thấy cả hai vừa khung. **Chưa commit, chưa xuất lại PDF.**

## Thứ tự mới

| Slide | Nội dung |
| --- | --- |
| 32 | Vì sao bộ rule OWASP không thấy lỗi ở dòng 144? |
| **33** | **Tùy chỉnh một rule có sẵn cho dự án** (trước là 34) |
| **34** | **Đặt ra rule để Semgrep nhận ra mẫu lỗi của EShop** (trước là 33) |
| 35 | Semgrep báo đúng dòng 144 |

Mạch mới:
- **Slide 32:** ruleset có sẵn bỏ sót lỗi.
- **Slide 33:** cách tùy chỉnh một rule. Nhóm không có rule gần đúng để sửa nên viết mới, nhưng vẫn đi qua các bước.
- **Slide 34:** rule nhóm viết ra.

Câu "nhóm … viết mới" ở slide 33 trở thành câu dẫn sang slide 34.

**Đã sửa thêm:** tiêu đề cột phải chỉ còn "Trong rule của nhóm". Mình bỏ phần "(slide sau)" vì dòng 3 nói về rule XSS ở slide 29, không nằm ở slide sau.

**Nói khi chuyển slide:**
> "Muốn tùy chỉnh rule có sẵn thì đi 5 bước này. Nhóm không có rule gần đúng để lấy về sửa, nên viết mới, và đây là rule đó."

Nếu An đồng ý, mình sẽ xuất lại PDF và PPTX, rồi gửi message của 2 commit để An duyệt:
1. `[slides] show what the group did for each customisation step and move it before the group rule in the backup deck`
2. `[slides] re-export the backup deck to PDF and PPTX`

## Prompt 40 — 13:43 29/11/2026

```text
bỏ câu "nhưng vẫn đi qua các bước còn lại"
```

**Claude:**

Mình đã bỏ câu đó. Đã chụp lại slide 33 để kiểm: vừa khung. Vẫn chưa commit, chưa xuất lại PDF.

Câu dẫn giờ là:
> Khi rule có sẵn bỏ sót hoặc báo nhầm, sửa lại cho khớp cách viết code của dự án. Nhóm không có rule gần đúng để sửa, nên viết mới:

Bảng bên dưới giữ nguyên.

Nếu ổn, mình sẽ xuất lại PDF, PPTX, rồi gửi An message của 2 commit để duyệt.

## Prompt 41 — 13:49 29/11/2026

```text
trong cột rule của nhóm vừa lấy ví dụ của XSS vừa lấy SQL injection à.
Lấy 1 cái thôi cho mạch lạc dễ hiểu. chèn ảnh nếu có thể cho dễ hiểu
```

**Claude:**

Chọn 1 rule thì phải là rule có đủ ví dụ cho cả 5 bước. Rule SQL không có `pattern-not`, nên mình kiểm xem rule XSS có test không:

Mình đã sửa slide 33 và slide 36 trên máy. Đã chụp lại cả hai: vừa khung. **Chưa commit, chưa xuất lại PDF.**

## Slide 33: chỉ dùng rule XSS, có ảnh
**Câu dẫn:** "… Nhóm không có rule gần đúng để sửa, nên viết mới. Ví dụ với rule XSS:"

**Bên trái có 2 ảnh:**
- Rule XSS (`scripts/semgrep_eshop_rules.yaml` dòng 41–58), tô vàng dòng 55, 56, 58.
- **File test của rule XSS** (`scripts/tests/eshop_xss.test.jsx` dòng 10–17). Ảnh này mới dựng từ file thật.

**Bên phải là bảng.** Mỗi bước chỉ vào đúng dòng trong ảnh:

| Bước tùy chỉnh | Rule XSS của nhóm |
| --- | --- |
| 1. Lấy YAML rule gần đúng | Bỏ qua: 13 ruleset không rule nào bắt được 4 chỗ `dangerouslySetInnerHTML` |
| 2. Sửa mẫu | **Dòng 55–56:** tìm `dangerouslySetInnerHTML` có `__html` là giá trị bất kỳ (`$X`) |
| 3. Thêm `pattern-not` | **Dòng 58:** bỏ qua khi `__html` là chữ viết sẵn |
| 4. `severity`, `message` | **Dòng 43–47:** mức `Blocking`, lời khuyên in bằng `{value}` |
| 5. Test | 2 case lỗi phải bị bắt (`ruleid`), 1 case chữ viết sẵn không được bắt (`ok`): `1/1 All tests passed` |

**Vì sao chọn rule XSS mà không chọn rule SQL:** rule SQL chỉ có một dòng regex, không có `pattern-not`, nên không minh họa được bước 3. Rule XSS có đủ cả 5 bước.

`1/1 All tests passed` lấy từ `scripts/tests/test_output.txt`, file lưu kết quả lần chạy test thật. Trên slide đó là chữ trích lại, không phải ảnh chụp terminal.

## Đính chính: con số `2/2` mình giải thích sai trước đây
- Trước đây mình nói `2/2` là "khớp cả 2 nhãn". **Sai.**
- File `eshop_rules.test.js` có nhãn cho **2 rule**: rule SQLi (2 nhãn) và rule lỗi gửi SQL về client (3 nhãn).
- `2/2` nghĩa là **cả 2 rule đều đạt mọi nhãn của mình**. Tương tự, file XSS chỉ có nhãn cho 1 rule nên ra `1/1`.

**Slide 36 đã sửa** câu thành: "Mọi nhãn đều khớp: `2/2` là cả 2 rule có nhãn trong file này đều đạt."

Nếu thầy hỏi "2/2 là gì?":
> "Là 2 rule được test trong file này, rule nào cũng khớp đúng mọi nhãn phải bắt và không được bắt."

## Khi An duyệt
Mình sẽ xuất lại PDF và PPTX, rồi gửi message của 2 commit để An duyệt:
1. `[slides] walk through the customisation steps with the XSS rule before the group rule in the backup deck` (gồm cả ảnh `inj_test_xss.png` và sửa câu `2/2` ở slide 36)
2. `[slides] re-export the backup deck to PDF and PPTX`

## Prompt 42 — 13:55 29/11/2026

```text
vậy thì chuyển slide này lên sau 29 cho hợp lý
```

**Claude:**

Mình đã chuyển slide "Tùy chỉnh" lên ngay sau slide 29 "Một rule gồm những phần nào". Đã chụp lại để kiểm: vừa khung. **Chưa commit, chưa xuất lại PDF.**

## Thứ tự mới

| Slide | Nội dung |
| --- | --- |
| 28 | Rule có sẵn: là gì, lấy ở đâu, dùng thế nào |
| 29 | Một rule gồm những phần nào (rule XSS) |
| **30** | **Tùy chỉnh một rule có sẵn cho dự án** (rule XSS và file test) |
| 31–32 | Cài Semgrep, Quét bằng ruleset OWASP |
| 33 | Vì sao ruleset OWASP không thấy dòng 144 |
| 34 | Rule của nhóm (rule SQL) |
| 35–37 | Output, Kiểm thử rule, Chạy lại và chặn merge |

Phần "rule" giờ đi liền 3 slide: rule có sẵn là gì → rule gồm những phần nào → tùy chỉnh rule thế nào. Slide 29 và 30 cùng dùng ảnh rule XSS. Slide 29 giải thích **từng phần** của rule, slide 30 cho thấy **từng bước** làm ra rule đó, nên người nghe đang nhìn đúng rule ấy khi sang slide 30.

## Đã chỉnh thêm vì slide được đưa lên trước
Dòng 1 của bảng trước đây ghi "13 ruleset đã thử…". Con số 13 chỉ được giới thiệu ở slide 33, nên đặt ở slide 30 thì người nghe chưa biết nó từ đâu ra. Mình đổi thành:
> "Bỏ qua: Các ruleset nhóm đã thử đều không bắt được 4 chỗ `dangerouslySetInnerHTML`"

**Nói khi trình bày:**
> "Rule có sẵn bỏ sót hay báo nhầm thì tùy chỉnh theo 5 bước này. Nhóm không có rule gần đúng để lấy về, nên viết mới rule XSS này: dòng 55–56 là mẫu, dòng 58 loại trường hợp an toàn, phần message là lời khuyên, và file test bên dưới có 2 case phải bắt, 1 case không được bắt."

Khi An duyệt, mình sẽ xuất lại PDF, PPTX và gửi message của 2 commit để An xem:
1. `[slides] walk through the customisation steps with the XSS rule after the rule structure slide of the backup deck` (gồm ảnh `inj_test_xss.png` và câu sửa `2/2` ở slide 36)
2. `[slides] re-export the backup deck to PDF and PPTX`

## Prompt 43 — 14:01 29/11/2026

```text
Chưa sửa, đề xuất với tôi: slide 29, 30 nói về lỗi XSS nhưng slide sau lại demo sulr SQL injection, có nên đổi slide 29, 30 lại thành rule SQL không
```

**Claude:**

## Đề xuất: **giữ slide 29, 30 dùng rule XSS**, chỉ thêm một câu nối ở slide 34

### Vì sao không nên đổi sang rule SQL
1. **Rule SQL không có gì để giải thích về cấu trúc.** Phần mẫu của nó chỉ là một dòng regex:
   ```
   - pattern-regex: '`[^`]*\b(SELECT|INSERT|UPDATE|DELETE)\b[^`]*\$\{[^`]*`'
   ```
   - Slide 29 sẽ mất các khái niệm quan trọng nhất của Semgrep: `pattern`, `$X`, `...`, `pattern-not`.
   - Regex cũng khó đọc hơn nhiều với người mới. Thầy dặn trình bày cho người mới hiểu công cụ.
2. **Slide 30 sẽ thiếu bước 3.** Rule SQL không có `pattern-not`, nên bước "thêm `pattern-not` cho trường hợp an toàn" không có ví dụ. Đây chính là chỗ cột phải từng khó hiểu.
3. **Rule XSS là ví dụ "đúng kiểu Semgrep"** (khớp theo cấu trúc code). Rule SQL dùng regex là cách đi tắt, phù hợp để nói "vì sao dùng regex" hơn là để dạy cấu trúc rule.

### Thực ra slide 34 không chỉ nói về SQL
Slide 34 "Đặt ra rule để Semgrep nhận ra mẫu lỗi của EShop" có 3 con số **1 / 4 / 15**, tức là kết quả của **cả 3 rule** (SQL, XSS, lỗi gửi SQL về client). Chỉ có ảnh là rule SQL, vì clip demo quay rule SQL và mạch chính của chương là lỗi dòng 144.

Chỗ bị "nhảy" chỉ là slide 34 không nói gì về rule XSS vừa xem. Nên chỉ cần **thêm một câu dẫn** ở đầu slide 34:
> "Nhóm viết 3 rule: XSS (đã xem ở slide trước), SQL injection (dưới đây) và lỗi gửi SQL về client."

Thêm câu này thì người nghe hiểu: rule XSS là ví dụ để học cấu trúc, rule SQL là rule bắt lỗi dòng 144 mà demo đang theo.

### So sánh nhanh

| | Giữ XSS + thêm câu nối (đề xuất) | Đổi 29, 30 sang SQL |
| --- | --- | --- |
| Dạy được `pattern`, `$X`, `pattern-not` | Có | Không, chỉ có regex |
| Slide 30 đủ 5 bước | Có | Thiếu bước 3 |
| Khớp với clip demo (rule SQL) | Có, nhờ câu nối | Có |
| Mức sửa | 1 câu ở slide 34 | Viết lại 2 slide, dựng lại ảnh |

**Nếu thầy hỏi "sao rule SQL lại dùng regex?":**
> "Câu SQL nằm trong một chuỗi. Semgrep coi cả chuỗi là một giá trị, khó viết mẫu khớp vào bên trong, nên dùng regex tìm chuỗi có SELECT và `${` là cách đơn giản nhất."

An chọn hướng nào? Nếu giữ XSS, mình chỉ thêm câu nối ở slide 34 để An xem trước, chưa commit.

## Prompt 44 — 14:07 29/11/2026

```text
vậy còn con số 0/7 lỗi A05 và A10 thì sao
```

**Claude:**

Con số **0 / 7** ở slide 33 (Vì sao ruleset OWASP…) là kết quả của **ruleset có sẵn** `p/owasp-top-ten`. Sau khi nhóm tự viết 3 rule, con số đó thành **5 / 7**, nhưng hiện **chưa slide nào ghi ra**. Người nghe thấy "0 / 7" mà không thấy kết quả sau đó, nên không biết rule tự viết đã cải thiện được bao nhiêu.

## Rule nhóm bắt được lỗi nào trong 7 lỗi
Nguồn: `admin/weekly/W05/23120017/semgrep_custom_rules_triage.md`, mục 3 "So sánh trước / sau".

| STT | Lỗi | `p/owasp-top-ten` | Rule nhóm |
| --- | --- | --- | --- |
| 23 | SQL injection ô tìm kiếm | ✗ | ✓ `server.js:144` |
| 24 | XSS qua từ khóa tìm kiếm | ✗ | ✓ `Home.jsx:64` |
| 25 | Stored XSS qua tên | ✗ | ✓ `App.jsx:27` |
| 26 | Stored XSS qua địa chỉ giao hàng | ✗ | ✓ admin `App.jsx:801` |
| 59 | Lộ lỗi SQL | ✗ | ✓ 15 chỗ (gồm `server.js:149`) |
| 60 | Import dở dang (không có transaction) | ✗ | ✗ lỗi logic |
| 61 | Bỏ qua `err` trong callback | ✗ | ✗ lỗi logic, tìm bằng grep |
| | **Tổng** | **0 / 7** | **5 / 7** |

**Cách đọc 3 con số 1 / 4 / 15 ở slide 34:**
- **1:** dòng 144, lỗi #23.
- **4:** 4 chỗ in HTML thô, gồm #24, #25, #26 và `Home.jsx:71`. Chỗ `Home.jsx:71` là nơi trang in thông báo lỗi SQL ra, thuộc lỗi #59.
- **15:** 15 chỗ gửi `err.message` về client, cũng thuộc lỗi #59.

Tổng là 20 finding, ứng với 5 lỗi.

## Đề xuất
**Ở slide 34 (rule của nhóm):** thêm một dòng ngay dưới 3 con số:
> "Bắt được **5 / 7** lỗi A05, A10 (ruleset OWASP: 0 / 7). Còn 2 lỗi A10 dạng logic, nhóm tìm bằng grep và đọc code."

Thêm dòng này thì:
- "0 / 7" ở slide 33 có kết quả đối chiếu ngay sau đó.
- Nối được sang slide Giới hạn (dòng "Rule đã bắt được thì đủ") và slide A10.
- Rõ hơn câu "Từ 0 lên 20 finding" ở Best practice. Đếm finding không bằng đếm lỗi, vì 15 finding chỉ là 1 lỗi #59.

**Nếu thầy hỏi "sao không viết rule cho #60, #61?":**
> "#61 là callback nhận err nhưng không dùng. Đây là điều kiện 'thiếu một dòng code', rất khó viết thành mẫu Semgrep đơn giản. #60 là thiếu transaction, cũng là lỗi logic. Hai lỗi này nhóm tìm bằng grep và đọc code, ở slide A10."

An có muốn mình thêm dòng 5 / 7 này (cùng câu nối về rule XSS ở slide 34 như đã đề xuất) để xem trước không? Mình chưa sửa gì và chưa commit.

## Prompt 45 — 14:10 29/11/2026

```text
tại sao không bắt được 2 lỗi cuối. nhóm làm thiếu hả
```

**Claude:**

Câu trả lời ngắn: **một phần là do công cụ khó làm, một phần là nhóm chưa làm.** Mình thử viết nhanh một rule cho #61 để biết chắc Semgrep có làm được hay không. Rule này chỉ để thử, không thêm vào repo:

Máy hiện chưa chạy được Semgrep: Docker Desktop đang tắt, còn bản Python cài trên Windows không chạy. Vì vậy phần dưới là **đánh giá theo cách Semgrep hoạt động, mình chưa chạy thử**.

## Có phải nhóm làm thiếu không?
**Không thiếu lỗi:** cả 7 lỗi đều đã được tìm ra. #60 và #61 tìm bằng **grep và đọc code**, có trên slide A10 (bước 2 và 3). Cái chưa có chỉ là **rule Semgrep** cho 2 lỗi này.

**Còn lý do chưa có rule thì mỗi lỗi một khác:**

### #61: bỏ qua `err` trong callback, phần này là nhóm chưa làm
- Lỗi này là callback **nhận** `err` nhưng **không dùng tới**, ví dụ:
  ```js
  db.get("SELECT ...", [id], (err, row) => {
    res.json(row);          // không kiểm tra err
  });
  ```
- Semgrep **có khả năng viết được** rule kiểu "hàm có tham số `$ERR` nhưng thân hàm không nhắc tới `$ERR`", bằng `pattern` kết hợp `pattern-not`.
- Ghi chú W05 của An (`semgrep_custom_rules_triage.md`) viết: *"Semgrep khó biểu diễn… tạm để grep G5 lo phần này"*. Tức là lúc đó **chọn dùng grep cho nhanh**, chứ chưa chứng minh Semgrep không làm được.

### #60: import không có transaction, công cụ khó làm thật
- Lỗi nằm ở **thiết kế**: cả quá trình import phải "thành công hết hoặc không ghi gì". Code hiện tại ghi từng dòng trong vòng lặp, không có `BEGIN`/`COMMIT`/`ROLLBACK`.
- Có thể viết rule bắt "vòng lặp gọi `stmt.run` mà không có `BEGIN`", nhưng đó là đoán. Rule sẽ báo nhầm ở những chỗ ghi từng dòng là cố ý. Muốn biết có phải lỗi hay không thì phải hiểu nghiệp vụ.
- Loại lỗi này đúng là **đọc code và hiểu yêu cầu** thì hợp hơn rule theo mẫu.

## Slide đang nói hơi quá ở 2 chỗ
Hai chỗ này đang ghi rằng rule **không bắt được** cả 2 lỗi, trong khi #61 là nhóm **chưa viết** rule:
- **Slide Giới hạn:** "2 lỗi A10 (…) là lỗi logic, rule theo mẫu không bắt được."
- **Best practice ý 5:** "Rule theo mẫu không bắt được import thiếu transaction hay quên kiểm `err`."

Nếu thầy hỏi "thật sự không viết được à?" thì An khó trả lời. Mình đề xuất sửa cho đúng:
- **Slide Giới hạn:** "2 lỗi A10 là lỗi logic, khó viết thành mẫu: thiếu transaction cần hiểu nghiệp vụ; bỏ qua `err` có thể viết rule nhưng nhóm chọn grep. Nhóm tìm cả hai bằng grep và đọc code."
- **Best practice ý 5:** "Lỗi logic như thiếu transaction, quên kiểm `err` khó viết thành mẫu; dùng thêm grep và đọc code."

**Nếu thầy hỏi "sao không viết rule cho #61?":**
> "Có thể viết được, bằng mẫu 'callback có tham số err nhưng thân hàm không dùng err'. Nhóm đã tìm đủ 14 chỗ bằng grep nên chưa viết rule. Đây là việc nên làm tiếp nếu muốn CI tự chặn lỗi này."

## Gom lại các thay đổi đang chờ An duyệt
1. **Slide 34:** thêm câu nối về rule XSS, và dòng "Bắt được **5 / 7** lỗi (ruleset OWASP: 0 / 7)…".
2. **Slide Giới hạn và Best practice ý 5:** sửa câu cho đúng như trên.

Ngoài ra, An có muốn **viết thử rule cho #61** không? Cần bật Docker Desktop để chạy và test rule. Nếu chạy được, rule nhóm sẽ bắt **6 / 7**, và slide sẽ có thêm bằng chứng thật.

## Prompt 46 — 14:13 29/11/2026

```text
tôi nghĩ là bỏ 0/7 lỗi đi
```

**Claude:**

Mình bỏ con số "0 / 7" và dòng ghi chú 7 lỗi ở slide 33. Slide Giới hạn cũng nhắc "7 lỗi", nên mình đổi luôn chỗ đó cho khỏi treo:

Offset by one; render 33 and 42.

Mình đã bỏ "0 / 7". Đã chụp lại slide 33 và 42 để kiểm: vừa khung. **Chưa commit.**

## Đã sửa
- **Slide 33** "Vì sao bộ rule OWASP không thấy lỗi ở dòng 144?": bỏ con số **0 / 7** và dòng ghi chú "7 lỗi…". Giờ chỉ còn 2 con số: **1 / 13** (chỉ `p/expressjs` bắt được dòng 144) và **0 / 13** (không ruleset nào báo 4 chỗ in HTML thô).
- **Slide 42 "Giới hạn":** dòng đầu trước đây ghi "im lặng với 7 lỗi có thật". Bỏ 0/7 thì con số 7 không còn được giải thích ở đâu, nên mình đổi thành:
  > Ruleset OWASP im lặng với lỗi SQL injection ở dòng 144 và 4 chỗ XSS

Trong cả deck giờ không còn chỗ nào ghi "0 / 7" hay "7 lỗi".

## Còn treo, chờ An quyết
1. **Slide 42, dòng 1, cột trái:** chữ **"0 finding" là an toàn** hơi lệch. Ruleset OWASP thật ra có báo 3 finding (khóa JWT), chỉ không báo gì trong phần Injection. Mình đề xuất đổi thành **"Không báo là an toàn"**.
2. **Slide 42, dòng 3 và Best practice ý 5:** vẫn ghi rule theo mẫu "không bắt được" 2 lỗi A10. Như đã phân tích, với #61 thì nói vậy là quá. Đề xuất sửa thành "khó viết thành mẫu… nhóm chọn grep".
3. **Slide 34 (rule của nhóm):** thêm câu nối "Nhóm viết 3 rule: XSS (đã xem ở slide 29–30), SQL injection (dưới đây) và lỗi gửi SQL về client." Bỏ 0/7 rồi thì dòng "5 / 7" mình đề xuất trước đó cũng **không thêm nữa**.

An đồng ý mấy ý nào thì mình sửa nốt. Sau đó mình xuất lại PDF và gửi message commit để An duyệt.

## Prompt 47 — 14:20 29/11/2026

```text
thôi được rôi không sửa thêm nữa. Nãy giờ ta chỉ sửa slide 30 với 33, 42 thôi đúng không
```

**Claude:**

Gần đúng, nhưng còn **slide 36**. Mình so file hiện tại với commit cuối trên nhánh, có **4 slide thay đổi** và **1 ảnh mới**:

| Slide (số hiện tại) | Thay đổi |
| --- | --- |
| **30** Tùy chỉnh một rule có sẵn | Viết lại bằng rule XSS, thêm 2 ảnh và bảng 5 bước. **Chuyển vị trí** từ sau slide rule nhóm lên ngay sau slide 29 |
| **33** Vì sao bộ rule OWASP không thấy lỗi ở dòng 144? | Bỏ con số **0 / 7** và dòng ghi chú "7 lỗi" |
| **36** Rule cũng cần được kiểm thử | Sửa câu giải thích `2/2`: "là cả 2 rule có nhãn trong file này đều đạt" (trước đó ghi sai là "khớp 2 nhãn") |
| **42** Khi nào Semgrep khiến ta hiểu sai | Dòng đầu đổi "7 lỗi có thật" thành "lỗi SQL injection ở dòng 144 và 4 chỗ XSS" |
| Ảnh mới | `slides/img_html/inj_test_xss.png` (file test của rule XSS), dùng ở slide 30 |

Vì slide Tùy chỉnh chuyển lên, các slide 31–33 (Cài, Quét, Vì sao) **đều lùi xuống 1 số** so với trước, nhưng nội dung của slide Cài và slide Quét không đổi.

PDF và PPTX **chưa xuất lại**, nên vẫn là bản cũ trên nhánh.

Nếu An muốn commit, mình đề xuất 2 commit (chỉ có dòng tiêu đề):
1. `[slides] walk through the customisation steps with the XSS rule and drop the 0/7 count in the backup deck` (HTML và ảnh `inj_test_xss.png`)
2. `[slides] re-export the backup deck to PDF and PPTX`

An duyệt thì mình xuất PDF, commit và push lên nhánh `an/slides-injection`. PR #46 sẽ tự cập nhật.

## Prompt 48 — 14:32 29/11/2026

```text
tôi vừa mở docker. Bạn làm thử xem có cho lên 6/7 hay 7/7 được không. rồi giải thích lại cho tôi
```

**Claude:**

Docker đã chạy. Mình viết thử rule cho #61 và #60 trong thư mục scratchpad (không đưa vào repo), chạy bằng đúng Semgrep `1.180.0`, rồi so kết quả với những gì grep đã tìm được. Trước hết xem lại code của 2 lỗi:

Giờ viết rule thử và file test có nhãn, theo đúng cách nhóm đã làm với 3 rule cũ:

Rule #61 bị lỗi cú pháp mẫu (`PatternParseError`). Mình đổi sang cách đơn giản hơn: lấy toàn bộ thân hàm, rồi kiểm tra trong đó không có chữ `err`:

Cả 2 rule thử đều đạt test (`2/2`). Giờ chạy trên code thật của EShop và so với 14 chỗ grep đã tìm được:

Làm được: **lên 7/7**. Mình đã viết thử 2 rule mới, test và chạy trên code EShop thật bằng Semgrep `1.180.0`. Tất cả đều nằm trong scratchpad, **repo và slide chưa thay đổi gì**.

## Kết quả chạy thử

| Lỗi | Rule thử | Kết quả trên EShop |
| --- | --- | --- |
| #60 Import không có transaction | `eshop-loop-insert-without-transaction` | Bắt đúng **1 chỗ**: `server.js:213` (vòng `rows.forEach` của import). Không báo nhầm chỗ nào khác |
| #61 Bỏ qua `err` trong callback | `eshop-ignored-callback-err` (bản 2) | Bắt **18 chỗ**. Mọi callback không bị báo đều có `if (err)`, nên không bỏ sót và không báo nhầm |

Cả 2 rule đều có file test có nhãn (case phải bắt và case không được bắt): `2/2: ✓ All tests passed`.

Cộng với 3 rule cũ bắt #23, #24, #25, #26, #59, **Semgrep bắt được cả 7 lỗi**.

## Giải thích 2 rule

**Rule #60:**
- **Mẫu cần tìm:** vòng `$ROWS.forEach(...)` mà bên trong có gọi `$STMT.run(...)`, tức là ghi từng dòng trong vòng lặp.
- **`pattern-not-inside`:** không báo nếu vòng lặp nằm trong `db.serialize(...)` có `BEGIN`, tức là đã có transaction.
- **Giới hạn:** rule chỉ nhận ra đúng kiểu viết này (`forEach` + `run`). Gặp vòng `for` thường hay cách mở transaction khác thì phải bổ sung mẫu.

**Rule #61: mình thử 2 bản, và cách làm sai có ích để hiểu:**
- **Bản 1 tìm theo chữ:** "thân hàm không có chữ `err`". Bản này bắt được 14 chỗ, nhưng **bỏ sót 4 chỗ** (dòng 70, 325, 372, 531). Ở những chỗ đó, callback ngoài bỏ qua `err` của nó, còn callback lồng bên trong có `err` **của riêng nó**. Chữ `err` vẫn xuất hiện trong thân hàm nên rule tưởng đã kiểm tra.
- **Bản 2 tìm theo biến:** dùng `pattern-not` với `<... $ERR ...>`. Semgrep hiểu `$ERR` là **đúng biến tham số đó**, không phải chữ "err" bất kỳ. Bản này bắt đủ 18 chỗ.
- Đây là ví dụ rõ nhất cho chỗ Semgrep hơn grep: **Semgrep hiểu cấu trúc code, grep chỉ so chữ.**

## Phát hiện quan trọng: slide A10 đang ghi thiếu
Slide A10 (85) ghi "Tìm callback nhận `err` mà dòng kế tiếp không dùng tới: **14 chỗ**", tìm bằng lệnh grep. Thực tế có **18 chỗ**:

| | Grep (W04) | Rule bản 2 |
| --- | --- | --- |
| Callback dạng `(err, x) => {` | 14 | 14 |
| Callback dạng `function (err) {` (dòng 92, 336, 505, 562) | **Bỏ sót**, vì lệnh grep chỉ tìm kiểu mũi tên | Bắt được |
| **Tổng** | 14 | **18** |

Bốn chỗ bị bỏ sót đều là lỗi thật, ví dụ dòng 505:
```js
db.run("DELETE FROM users WHERE id = ?", [req.params.id], function (err) {
  res.json({ message: "User deleted" });   // xóa lỗi vẫn báo thành công
});
```
Nghĩa là hiện tại slide A10 **đang ghi sai số**, dù không thêm rule nào.

## Nếu đưa vào repo thì phải sửa những gì
1. **`scripts/semgrep_eshop_rules.yaml`**: thêm 2 rule. **`scripts/tests/`**: thêm case test.
2. **Slide:**
   - Slide rule nhóm: số finding đổi từ 20 thành 39 (thêm 18 + 1).
   - Slide A10: sửa 14 thành 18, và thêm cách tìm bằng Semgrep.
   - Slide Giới hạn và Best practice ý 5: bỏ câu "rule theo mẫu không bắt được".
3. **Vướng mắc:** các clip demo đã quay đang hiện **"3 rules… 20 findings"** (`Ran 3 rules on 25 files: 20 findings`, `echo $?` ra 1). Thêm rule thì slide và clip sẽ lệch số, trừ khi quay lại clip.

## Đề xuất
- **Ít nhất nên sửa slide A10 từ 14 thành 18 chỗ.** Đây là sửa lỗi số liệu, không phụ thuộc vào việc có thêm rule hay không. Lệnh grep trên slide cũng cần sửa để tìm được cả dạng `function (err)`, nếu không thì chạy lệnh sẽ ra 14, không khớp với 18.
- **Thêm 2 rule vào repo:** nên làm nếu nhóm còn thời gian quay lại clip demo. Nếu không, giữ 3 rule như cũ và nói trong phần Q&A: "đã thử viết rule cho #60, #61, chạy được trên EShop".

File thử nằm ở:
- `C:\Users\ASUS\AppData\Local\Temp\claude\aad6861cb0df2b4f\634d49e1-ca3f-4047-845b-2789df6408ba\scratchpad\semgrep_try\final_rules.yaml`
- `C:\Users\ASUS\AppData\Local\Temp\claude\aad6861cb0df2b4f\634d49e1-ca3f-4047-845b-2789df6408ba\scratchpad\semgrep_try\final_rules.js`

An muốn làm theo hướng nào?

## Prompt 49 — 14:42 29/11/2026 (kèm ảnh)

```text
hồi trước tìm 7 lỗi kiểu gì. Tự đọc code hả
```

**Claude:**

Đúng: **7 lỗi được tìm bằng cách đọc code**, có AI hỗ trợ, trước khi nhóm chạy công cụ nào. Mình kiểm lại tài liệu trong repo để chắc:

## 7 lỗi được tìm ra như thế nào
**Bước 1: khảo sát (đầu kỳ), đọc code và đối chiếu đặc tả.**
- File khảo sát cá nhân của An, `docs/khao-sat/23120017_EShop_Vulnerability_List.md`, ghi phương pháp là: *"Đọc source (SAST thủ công + AI) đối chiếu với đặc tả (README `FR-01…FR-24`, `SEC-01…SEC-07`)"*.
- Nghĩa là đọc từng file backend và frontend cùng AI, so với yêu cầu trong đặc tả (ví dụ SEC-05: không nối chuỗi vào truy vấn). Chỗ nào làm trái đặc tả thì ghi thành lỗi, kèm `file:dòng`.

**Bước 2: gộp danh sách nhóm.**
- Danh sách của các thành viên được gộp vào `docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md`. File này ghi rõ: *"Rà soát bằng đọc mã nguồn (SAST thủ công + AI) và `npm audit`. **Chưa chạy Semgrep / ZAP.**"*
- Cột phương pháp của STT 59, 60, 61 đều ghi **Manual**. Sau đó nhóm chia lỗi, và An nhận A05 (STT 23–26) cùng A10 (STT 59–62).

**Bước 3: W04, xác minh rồi mới chạy Semgrep.**
- An mở lại từng dòng code để xác nhận. File `semgrep_triage.md` có cột "Xác minh trong code".
- An viết các lệnh grep G1–G6 để tìm lại các lỗi, rồi chạy `p/owasp-top-ten` và đối chiếu: ruleset bắt được 0/7.
- STT 62 (sản phẩm không tồn tại trả HTTP 200) bị loại vì "chưa đủ căn cứ coi là lỗ hổng", nên còn **7**.

**Tóm lại:** lỗi được biết trước nhờ đọc code, rồi mới dùng Semgrep để xem công cụ có tìm lại được không. Đây cũng là lý do slide "Cách tiếp cận" (liệt kê 40 chỗ, lọc còn 6) đứng trước phần công cụ: đó là cách làm lại có hệ thống việc đọc code ban đầu.

## Câu "2 cái cuối khó" mình nói chưa chuẩn
- Mình nói vậy dựa vào ghi chú W05 của An: *"Semgrep khó biểu diễn 'err nhận nhưng không dùng'… tạm để grep"*. Đó là **nhận định lúc đó, chưa ai thử**.
- Hôm nay chạy thử thì **viết được cả hai**: #61 bắt đủ 18 chỗ, #60 bắt đúng dòng 213. Vậy câu đúng là "nhóm **chưa viết** rule cho 2 lỗi này", không phải "khó, không viết được".
- Bảng gộp lỗi từ đầu cũng đã đề xuất cho #61: *"Rule tìm callback có err nhưng không kiểm tra"*.

## Tin nhắn gợi ý để An trả lời bạn
> Hồi khảo sát nhóm đọc code với AI, so với đặc tả (FR, SEC) nên ra danh sách lỗi trước. Mình nhận A05 với A10, gồm 7 lỗi, xác minh lại từng dòng rồi mới chạy Semgrep. Ruleset OWASP bắt được 0 trên 7, nên mình tự viết 3 rule, bắt được 5 trên 7. Hai lỗi còn lại (import không có transaction, callback bỏ qua err) hồi đó mình tưởng khó viết rule nên tìm bằng grep. Hôm nay thử lại thì viết được cả hai, lên 7 trên 7. Thử luôn mới thấy grep cũ còn bỏ sót 4 callback dạng `function (err)`: đúng ra là 18 chỗ chứ không phải 14.

Nhắc lại: slide A10 đang ghi **14 chỗ**, số đúng là **18**. An muốn sửa chỗ này, và có đưa 2 rule mới vào repo hay không?

## Prompt 50 — 15:07 29/11/2026

```text
thôi bây giờ tôi không sửa slide nữa nền cứ để 14
```

**Claude:**

Được, giữ nguyên **14**. Con số này không sai: slide ghi đúng kết quả của **chính lệnh grep đó** ("callback nhận `err` mà dòng kế tiếp không dùng tới"). Lệnh chỉ tìm callback dạng mũi tên, nên ra 14.

Nếu thầy hỏi có còn chỗ nào nữa không, An có thể trả lời:
> "Lệnh grep này chỉ bắt callback dạng mũi tên. Em thử thêm bằng rule Semgrep thì có 4 chỗ dạng `function (err)` nữa, tổng là 18."

Rule thử vẫn nằm trong scratchpad, không đưa vào repo.

## Các thay đổi trên máy chưa commit
Từ lần sửa trước, vẫn còn những thay đổi này trên máy:

| Slide | Thay đổi |
| --- | --- |
| 30 | Tùy chỉnh rule: viết lại bằng rule XSS, chuyển lên sau slide 29 |
| 33 | Bỏ con số 0 / 7 |
| 36 | Sửa câu giải thích `2/2` cho đúng |
| 42 | Dòng đầu bỏ chữ "7 lỗi" |
| Ảnh mới | `inj_test_xss.png` |

An muốn:
- **(a)** commit các thay đổi này: xuất lại PDF/PPTX, tạo 2 commit, push lên PR #46; hay
- **(b)** bỏ hết, trả deck về đúng bản đang có trên PR #46?

Lưu ý: nếu chọn (b) thì slide 36 sẽ giữ câu sai "khớp cả 2 nhãn: 2/2", và slide 33 vẫn còn "0 / 7".

## Prompt 51 — 15:10 29/11/2026

```text
nói lại 13 rule là gì
```

**Claude:**

Đó là **13 ruleset** (bộ rule), không phải 13 rule. Ở W05, Ngọc đã quét EShop bằng 13 ruleset công khai trên Semgrep Registry. Kết quả nằm trong file `admin/weekly/W05/23120061/semgrep_extended_triage.md`.

## Vì sao quét 13 ruleset
- Ở W04, An chỉ quét bằng `p/owasp-top-ten` và ra 0/7 lỗi trong phần của mình.
- Ngọc quét thêm để biết đó là giới hạn của **ruleset OWASP** hay giới hạn của **Semgrep**.
- Cách chạy giống hệt lần của An: Semgrep `1.180.0`, không đăng nhập, cùng 3 thư mục. Mỗi ruleset chạy riêng để biết ruleset nào bắt được gì.

## 13 ruleset và kết quả

| Ruleset | Là gì | Số rule chạy | Finding |
| --- | --- | --- | --- |
| `p/default` | Bộ mặc định của Semgrep | 217 | 5 |
| `p/nodejsscan` | Rule cho Node.js | 114 | 7 |
| `p/owasp-top-ten` | Theo OWASP Top 10 | 75 | 3 |
| `p/javascript` | Rule cho JavaScript | 68 | 3 |
| `p/expressjs` | Rule cho Express (backend EShop) | 65 | 4 (**có dòng 144**) |
| `p/secrets` | Tìm khóa, mật khẩu viết cứng | 41 | 3 |
| `p/security-audit` | Rà soát bảo mật chung | 30 | 3 |
| `p/xss` | Riêng lỗi XSS | 11 | **0** |
| `p/insecure-transport` | Kết nối không mã hóa (http) | 8 | 1 |
| `p/sql-injection` | Riêng lỗi SQL injection | 6 | **0** |
| `p/jwt` | Lỗi dùng JWT | 6 | 3 |
| `p/eslint-plugin-security` | Rule bảo mật kiểu ESLint | 6 | 0 |
| `p/react` | Rule cho React (frontend EShop) | 4 | **0** |

Bỏ trùng thì còn **13 finding**, phần lớn là khóa JWT viết cứng.

## Các con số trên slide lấy từ đây
- **1 / 13:** chỉ `p/expressjs` bắt được SQL injection ở dòng 144.
- **0 / 13:** không ruleset nào báo 4 chỗ `dangerouslySetInnerHTML` (XSS).
- **Điều bất ngờ:** `p/sql-injection` và `p/xss` mang đúng tên loại lỗi nhưng ra **0 finding**. Log của chúng gợi ý `semgrep login`, tức phần lớn rule trong các bộ này là bản Pro, không đăng nhập thì không chạy được. Đây là lý do câu chốt trên slide: "tên bộ rule không có nghĩa là nó bắt được lỗi đó".

**Nếu thầy hỏi "sao chọn 13 cái này?":**
> "Nhóm chọn các ruleset hợp với EShop: bộ chung (default, security-audit, owasp), theo ngôn ngữ và framework (javascript, nodejsscan, expressjs, react), và theo loại lỗi (sql-injection, xss, jwt, secrets…)."

Các thay đổi slide 30, 33, 36, 42 vẫn đang chờ An chọn: (a) commit và push, hay (b) bỏ.

## Prompt 52 — 15:12 29/11/2026

```text
commit lại nhưng không push. Rồi tạo sẵn nhánh w11, xuất prompt log, thêm 2 rule và case mới, cũng không push
```

**Claude:**

Mình làm theo thứ tự: (1) commit các thay đổi slide trên nhánh hiện tại, (2) tạo nhánh tuần 11, (3) xuất prompt log, (4) thêm 2 rule và case test. Không push.

Bước 1: xuất lại PDF và PPTX rồi commit:

Bước 1 xong: nhánh đi trước remote 2 commit, chưa push. Bước 2: tạo nhánh tuần 11 từ `origin/main`, đặt tên theo kiểu `an/w10` trước đây:

Không có email, token hay mật khẩu nào lộ trong log. Tên máy chỉ xuất hiện dạng rút gọn `ASUS@LAPTOP-…`. Ghi file kèm phần đầu giống log W10:

Bước 4: thêm 2 rule và case test. Trước hết xem phần cuối file rule và README của thư mục test để viết theo đúng kiểu cũ:

Giờ thêm 2 rule vào cuối `scripts/semgrep_eshop_rules.yaml`, viết theo đúng kiểu ghi chú của 3 rule cũ. Đây là bản 2 của rule #61 (hiểu theo biến, đã kiểm trên EShop):

Cả 2 file test đều đạt: `4/4` (4 rule có nhãn trong file JS) và `1/1` (rule XSS). Quét toàn bộ EShop với 5 rule để chốt số finding:

Kết quả: **39 finding**, 0 lỗi (20 cũ, cộng 18 callback bỏ qua `err`, cộng 1 chỗ import). Cập nhật README và file kết quả test cho khớp:

Commit về rule trước đây dùng tiền tố `[semgrep]`. Mình chia làm 3 commit, không push:

Mình đã làm xong 4 việc. **Không push nhánh nào.** Không commit nào có Claude (tác giả và message đều đã kiểm).

## 1. Nhánh `an/slides-injection`: 2 commit mới, chưa push
```
d4c2f65 [slides] walk through the customisation steps with the XSS rule and drop the 0/7 count in the backup deck
5c111cc [slides] re-export the backup deck to PDF and PPTX
```
- Gồm các thay đổi slide 30, 33, 36, 42 và ảnh `inj_test_xss.png`.
- PDF và PPTX đã xuất lại, script báo "Không slide nào tràn khung".
- Nhánh đang đi trước remote 2 commit. Khi push, PR #46 sẽ tự cập nhật.

## 2. Nhánh mới `an/w11`: tạo từ `origin/main` mới nhất (sau khi merge PR #48), 3 commit
```
070f20d [semgrep] add rules for ignored callback errors and the import without a transaction
7d582d9 [semgrep] add test cases for the two new A10 rules
d9a75a2 [admin] add An week-11 prompt log
```
Tiền tố `[semgrep]` giống các commit rule trước đây.

## 3. Prompt log tuần 11
- File: `admin/weekly/W11/23120017_prompt_log.md`.
- Gồm 52 prompt, từ 14:53 28/11 đến 15:12 29/11. Tuần 11 tính từ thứ Bảy 28/11 nên không lấy prompt của tuần 10.
- Đã quét: không có email, token, mật khẩu. Tên máy chỉ xuất hiện dạng rút gọn `ASUS@LAPTOP-…`.
- **Lưu ý:** tuần chưa hết (đến thứ Sáu 4/12). Cuối tuần cần xuất lại để có đủ prompt.

## 4. Hai rule mới và case test

**Rule mới trong `scripts/semgrep_eshop_rules.yaml`:**

| Rule | Lỗi | Bắt trên EShop |
| --- | --- | --- |
| `eshop-ignored-callback-err` | #61 bỏ qua `err` | 18 callback |
| `eshop-loop-insert-without-transaction` | #60 import không có transaction | `server.js:213` |

- Ghi chú đầu file cũng sửa lại: 3 rule đầu cho #23–#26, #59; 2 rule sau cho #60, #61.

**Case test thêm vào `scripts/tests/eshop_rules.test.js`:**
- Rule #61 có 4 case, gồm cả case callback ngoài bỏ qua `err` trong khi callback lồng bên trong kiểm tra `err` của nó.
- Rule #60 có 2 case.

**Kết quả chạy thật bằng Semgrep `1.180.0`:**
- `eshop_rules.test.js`: `4/4: ✓ All tests passed`. `eshop_xss.test.jsx`: `1/1: ✓ All tests passed`.
- Quét toàn bộ EShop: **39 finding** (1 SQLi, 4 XSS, 15 lộ lỗi, 18 bỏ qua `err`, 1 import), 0 lỗi. Cả 7 lỗi đều được bắt.
- `scripts/tests/README.md` (5 rule) và `test_output.txt` (`4/4`) đã cập nhật theo.

## Cần lưu ý
Repo bây giờ khác slide và clip:
- Slide và clip vẫn ghi **3 rule, 20 finding**, và slide A10 ghi **14 chỗ**.
- Khi `an/w11` được merge, ai chạy file rule sẽ ra **5 rule, 39 finding**.

Vì An quyết định không sửa slide nữa, khi trình bày An nên nói rõ: "Lúc quay demo nhóm có 3 rule. Sau đó viết thêm 2 rule cho #60, #61 nên giờ ra 39 finding."

Ghi chú tuần (`admin/weekly/W11/23120017.md`) chưa có. Nếu An cần, mình soạn ghi chú này để An duyệt trước khi commit.

## Prompt 53 — 15:57 29/11/2026

```text
đây là bị gì:

<pasted_content id="757b">
$ git checkout main
Unlink of file 'slides/Seminar_Slides_backup_vi.pptx' failed. Should I try again? (y/n) n
error: unable to unlink old 'slides/Seminar_Slides_backup_vi.pptx': Invalid argument
Updating files: 100% (91/91), done.
M       slides/Seminar_Slides_backup_vi.pptx
Switched to branch 'main'
Your branch is behind 'origin/main' by 268 commits, and can be fast-forwarded.
  (use "git pull" to update your local branch)
</pasted_content id="757b">
```

**Claude:**

Có một điểm quan trọng: `origin/main` **không còn file** `slides/Seminar_Slides_backup_vi.pptx`. Mình kiểm xem deck dự phòng trên `main` mới bị đổi tên hay bị xóa:

## Lỗi này là gì
File `slides/Seminar_Slides_backup_vi.pptx` **đang bị một chương trình mở**, nhiều khả năng là PowerPoint (lúc nãy mình xuất file này, có thể An đã mở ra xem). Windows không cho xóa hay ghi đè file đang mở, nên:
- Git đã chuyển sang `main`, nhưng **không thay được file `.pptx`** đó.
- File trên máy vẫn là bản của nhánh `an/slides-injection`, nên git báo `M` (đã sửa).

**Không mất gì:** bản `.pptx` đó đã nằm trong commit `5c111cc` của nhánh `an/slides-injection`.

**Cách sửa:**
1. Đóng PowerPoint (hoặc chương trình nào đang mở file `.pptx` đó).
2. Chạy:
   ```bash
   git restore slides/Seminar_Slides_backup_vi.pptx   # trả file về đúng bản của main
   git pull                                           # main trên máy đang chậm 268 commit
   ```

## Có một việc quan trọng hơn: deck dự phòng đã đổi tên trên `main`
Mình kiểm `origin/main` và thấy:
- **PR #46 đã được merge** lúc 09:52 sáng nay. Cả 28 slide chương Injection trên `main` giống hệt bản trong PR.
- Cũng hôm nay, commit `52fc525` (angquoc) **đổi tên deck dự phòng thành deck thuyết trình chính**:
  `Seminar_Slides_backup_vi.html` → `Seminar_Slides_vi.html` (cả PDF và PPTX cũng đổi theo).
- Sau đó các bạn tiếp tục sửa file mới. Deck giờ có 101 slide, có thêm các slide ZAP và AI skill.

**Hệ quả với 2 commit chưa push trên `an/slides-injection`** (slide 30, 33, 36, 42, ảnh `inj_test_xss.png`):
- 2 commit này sửa file **tên cũ**, mà trên `main` file đó không còn nữa.
- PR #46 đã đóng, nên push lên nhánh cũ cũng không vào PR nào.

## Đề xuất
Tạo nhánh mới từ `origin/main`, rồi **chuyển nguyên các thay đổi đó sang file mới** `slides/Seminar_Slides_vi.html`. Chỉ thay đúng 4 slide của An, không đụng slide của bạn khác. Sau đó xuất lại PDF/PPTX của deck mới, commit, và **chờ An cho phép mới push và mở PR**.

Nhánh `an/w11` (2 rule mới, case test, prompt log) **không bị ảnh hưởng**, vì nhánh này tạo từ `origin/main` mới nhất và không đụng tới slide.

An đóng PowerPoint và chạy 2 lệnh trên trước nhé. Sau đó An có muốn mình chuyển các thay đổi slide sang file mới như đề xuất không?

## Prompt 54 — 18:18 01/12/2026

```text
đã có bản slide cuối cùng trong main. Giờ cập nhật an/w11 theo main rồi push lên. không mở PR
```

**Claude:**

Cây làm việc sạch. Trước khi đưa `an/w11` lên `main` mới, mình kiểm xem từ lúc tạo nhánh, `main` có ai sửa các file mà nhánh này cũng sửa không:

`main` có thêm 7 commit nhưng không đụng tới các file của nhánh này. Nhánh chưa push bao giờ, nên mình **rebase** lên `origin/main` cho lịch sử thẳng, rồi push:

Nhánh `an/w11` đã được cập nhật theo `main` và push lên GitHub. **Mình không mở PR.**

- **Cập nhật:** nhánh đã được rebase lên `origin/main` mới nhất (`586f208`, sau khi merge PR #49). `main` có thêm 7 commit nhưng không ai sửa file rule, file test hay `admin/weekly/W11/`, nên không có xung đột.
- **3 commit trên nhánh** (mã commit đổi do rebase, nội dung giữ nguyên):
  ```
  4a0f0cb [semgrep] add rules for ignored callback errors and the import without a transaction
  8173805 [semgrep] add test cases for the two new A10 rules
  5c789de [admin] add An week-11 prompt log
  ```
- **Push:** `origin/an/w11` đã tạo, nhánh trên máy khớp với remote.

Lưu ý:
- **Prompt log W11** mới có prompt đến 15:12 29/11. Hôm nay đã 1/12 và tuần 11 kéo dài tới thứ Sáu 4/12, nên cuối tuần cần xuất lại cho đủ trước khi mở PR.
- **Nhánh `an/slides-injection`** vẫn còn 2 commit chưa push (slide 30, 33, 36, 42). Hai commit đó sửa file tên cũ. Nếu An đã chốt bản slide cuối trên `main` thì có thể bỏ 2 commit này. Mình chưa xóa gì.

## Prompt 55 — 18:20 01/12/2026

```text
Lập lại kịch bản thuyết trình và thao tác chi tiết phần của mình. Sao cho đầy đủ và dễ hiểu, vừa đủ thời gian
```

**Claude:**

Mình đọc bản slide cuối trên `main` và kịch bản chung của nhóm trước, để kịch bản của An khớp đúng số slide và khung thời gian:

Mình kiểm số slide và các slide thuộc đường chính trong bản deck cuối trên `main`:

Kiểm lại cột "Mở slide" trong phần hỏi đáp: bản deck cuối đã bỏ slide có dòng 160 và câu về Semgrep bản miễn phí. Mình sửa 2 dòng đó cho khớp:

Mình đã soạn kịch bản phần của An theo **bản deck cuối trên `main`** (98 slide). File nằm ở `draft/Kich_ban_An_Semgrep.md`; thư mục `draft/` bị gitignore nên file không vào repo.

## Cần biết trước
1. **Số slide trong kịch bản chung đã cũ.** File `slides/Kich_ban_thuyet_trinh.md` (bản 29/11) vẫn ghi "25, 26, rồi 39, 43" của deck 105 slide. Sau đó nhóm đã sắp lại chương Injection (commit `e435a9a`). Đường chính phần An bây giờ là **17, 18, 22, 23, 24, 25, 28, 33, 36**, và phần của Hương bắt đầu ở slide 39. Nên báo nhóm sửa lại kịch bản chung.
2. **Hôm demo, repo phải ở nhánh `main`, không ở `an/w11`.** `an/w11` có 5 rule, quét ra **39 finding**, trong khi slide 28 ghi **20 finding**.

## Kịch bản tóm tắt (7:25 đến 9:53, tổng 2 phút 28 giây)

| Giờ | Màn hình | Ý chính |
| --- | --- | --- |
| 7:25 | Slide 17 Khái niệm | SQL injection ở ô tìm kiếm; Reflected và Stored XSS |
| 7:43 | Slide 18 Output tester cần | File, dòng, loại lỗi, vì sao nguy hiểm, cách sửa, chạy lại được |
| 7:57 | Slide 22 Tiêu chí | Đạt tiêu chí 1, 2, 5 nên chọn Semgrep |
| 8:08 | Slide 23 Cách Semgrep hoạt động | Rule, ruleset, finding |
| 8:17 | Slide 24 Rule có sẵn | Registry, `--config` nhận tên ruleset hoặc file |
| 8:28 | Slide 25 Cấu trúc rule | `pattern`, `$X`, `pattern-not` |
| 8:41 | **Git Bash 1** | Ruleset OWASP: 75 rule, 3 finding, không có dòng 144 |
| 8:55 | Slide 28 Tự viết rule | Dòng 33 là mẫu, dòng 24–26 là lời khuyên |
| 9:06 | **Git Bash 2** | Chỉ từng phần của finding dòng 144; tổng 20 finding |
| 9:20 | Slide 33 Kết quả SQLi | iPhone ra 1, `' OR '1'='1` ra 5, UNION lộ tài khoản |
| 9:36 | Slide 36 Giới hạn và best practice | 3 bài học |

Mỗi bước trong file đều có **lời nói đầy đủ** (đếm theo 210 tiếng một phút), **thao tác cụ thể** (phím `→`, `Alt + Tab`, chỉ vào chỗ nào trên màn hình) và **câu chuyển lời** cho Hương.

## File còn có
- **Chuẩn bị:** 2 lệnh quét chạy sẵn, kèm kết quả phải thấy (`3 findings`, `20 findings`), cách mở deck, và các file output dự phòng.
- **Nếu lệnh lỗi hoặc trễ giờ:** dùng file dự phòng nào, và 4 chỗ cắt theo thứ tự. Không cắt phần chỉ vào terminal và slide 33.
- **Hỏi đáp:** 14 câu thầy dễ hỏi (dòng 144, 6 chỗ, rule có sẵn, 13 ruleset, nhãn và `2/2`, PoC, self-XSS, A10…). Mỗi câu có trả lời ngắn và số slide để mở kèm.
- **Tự kiểm trước buổi:** bấm giờ khi đọc to, chạy thử lệnh trên máy demo, kiểm ra đúng 20 finding.

Mốc giờ trong file là ước tính theo tốc độ nói, **chưa bấm giờ thật**. An nên đọc to một lần và bấm giờ. Nếu dư hơn 15 giây thì cắt theo mục 3 trong file.

## Prompt 56 — 18:30 01/12/2026

```text
tôi lỡ checkout trong backend của eshop, có ảnh hưởng gì không:

<pasted_content id="757b">
ASUS@LAPTOP-… MINGW64 /d/codeStudy/test/Homeworks/eshop-security-t09-group05/eshop-sut/backend (main)
$ git checkout main
M       README.md
M       api_specification.md
M       backend/database.js
M       backend/database.sqlite
M       backend/package-lock.json
M       backend/package.json
M       backend/server.js
M       backend/test_profile.js
M       frontend-admin/.gitignore
M       frontend-admin/README.md
M       frontend-admin/eslint.config.js
M       frontend-admin/index.html
M       frontend-admin/package-lock.json
M       frontend-admin/package.json
M       frontend-admin/postcss.config.js
M       frontend-admin/public/icons.svg
M       frontend-admin/src/App.css
M       frontend-admin/src/App.jsx
M       frontend-admin/src/assets/vite.svg
M       frontend-admin/src/index.css
M       frontend-admin/src/main.jsx
M       frontend-admin/tailwind.config.js
M       frontend-admin/vite.config.js
M       frontend-mobile/.gitignore
M       frontend-mobile/App.js
M       frontend-mobile/app.json
M       frontend-mobile/index.js
M       frontend-mobile/package-lock.json
M       frontend-mobile/package.json
M       frontend-web/.gitignore
M       frontend-web/README.md
M       frontend-web/eslint.config.js
M       frontend-web/index.html
M       frontend-web/package-lock.json
M       frontend-web/package.json
M       frontend-web/postcss.config.js
M       frontend-web/public/icons.svg
M       frontend-web/src/App.css
M       frontend-web/src/App.jsx
M       frontend-web/src/assets/vite.svg
M       frontend-web/src/context/AuthContext.jsx
M       frontend-web/src/context/CartContext.jsx
M       frontend-web/src/index.css
M       frontend-web/src/main.jsx
M       frontend-web/src/pages/Cart.jsx
M       frontend-web/src/pages/Checkout.jsx
M       frontend-web/src/pages/ForgotPassword.jsx
M       frontend-web/src/pages/Home.jsx
M       frontend-web/src/pages/Login.jsx
M       frontend-web/src/pages/ProductDetail.jsx
M       frontend-web/src/pages/Profile.jsx
M       frontend-web/src/pages/Register.jsx
M       frontend-web/tailwind.config.js
M       frontend-web/vite.config.js
M       run_servers.sh
M       setup_guide.md
Already on 'main'
Your branch is up to date with 'origin/main'.

ASUS@LAPTOP-… MINGW64 /d/codeStudy/test/Homeworks/eshop-security-t09-group05/eshop-sut/backend (main)
$ git diff --stat
git diff README.md
 README.md                                 |   576 +-
 api_specification.md                      |   428 +-
 backend/database.js                       |   238 +-
 backend/database.sqlite                   |   Bin 36864 -> 36864 bytes
 backend/package-lock.json                 |  3326 +++---
 backend/package.json                      |    40 +-
 backend/server.js                         |  1144 +-
 backend/test_profile.js                   |    16 +-
 frontend-admin/.gitignore                 |    48 +-
 frontend-admin/README.md                  |    32 +-
 frontend-admin/eslint.config.js           |    42 +-
 frontend-admin/index.html                 |    26 +-
 frontend-admin/package-lock.json          |  7362 ++++++------
 frontend-admin/package.json               |    64 +-
 frontend-admin/postcss.config.js          |    12 +-
 frontend-admin/public/icons.svg           |    48 +-
 frontend-admin/src/App.css                |   368 +-
 frontend-admin/src/App.jsx                |  1844 +--
 frontend-admin/src/assets/vite.svg        |     2 +-
 frontend-admin/src/index.css              |    16 +-
 frontend-admin/src/main.jsx               |    20 +-
 frontend-admin/tailwind.config.js         |    22 +-
fatal: ambiguous argument 'README.md': unknown revision or path not in the working tree.
Use '--' to separate paths from revisions, like this:
'git <command> [<revision>...] -- [<file>...]'

ASUS@LAPTOP-… MINGW64 /d/codeStudy/test/Homeworks/eshop-security-t09-group05/eshop-sut/backend (main)
$
</pasted_content id="757b">
```

**Claude:**

Mình kiểm repo `eshop-sut` (chỉ đọc, không sửa gì):

**Không ảnh hưởng gì.** Code EShop vẫn giữ nguyên bản còn lỗi, demo chạy bình thường.

## Lệnh vừa chạy không làm gì cả
- `eshop-sut` là một repo git riêng, nằm trong repo nhóm. Repo nhóm bỏ qua thư mục này bằng `.gitignore`.
- Repo đó **đang ở sẵn nhánh `main`**. Vì vậy `git checkout main` chỉ báo `Already on 'main'` rồi thôi, không đổi file nào.
- Danh sách `M` là trạng thái **có từ trước**, không phải do lệnh vừa rồi.

## Vì sao gần như file nào cũng báo `M`
Mình so lại nhưng **bỏ qua khác biệt ký tự xuống dòng**: chỉ còn **1 file** khác thật là `backend/database.sqlite`.
- **Các file code:** git lưu với ký tự xuống dòng kiểu Linux (`LF`), còn file trên máy là kiểu Windows (`CRLF`). Ví dụ `server.js` hiện là `i/lf w/crlf`. Git coi mỗi dòng là "đã sửa", nên mới ra con số lớn như `server.js | 1144 +-`, nhưng **nội dung code giống hệt bản gốc**.
- **`database.sqlite`:** dữ liệu thay đổi do lúc trước chạy `node database.js` và PoC (ví dụ PoC đăng ký thêm user). Đây là chuyện bình thường, và trước buổi demo vẫn phải tạo lại dữ liệu:
  ```bash
  cd eshop-sut/backend && node database.js
  ```

## Một điều cần lưu ý cho buổi demo
Danh sách chuẩn bị trong kịch bản chung có bước *"`git -C eshop-sut status` không có thay đổi"*. Trên máy An, lệnh này sẽ **luôn báo `M` khắp nơi** vì lý do xuống dòng ở trên, dễ làm tưởng code đã bị sửa. Để kiểm đúng "code chưa bị sửa (chưa áp bản fix)", dùng lệnh này thay thế:
```bash
git -C eshop-sut diff --ignore-cr-at-eol --stat
```
Nếu chỉ hiện `backend/database.sqlite` thì code vẫn là bản còn lỗi.

Lưu ý thêm: lệnh `git diff README.md` của An bị lỗi vì đang đứng trong thư mục `backend/`, nên git không tìm thấy `README.md`. Muốn xem file đó thì chạy `git diff -- ../README.md`. Nhưng như trên, nó chỉ khác ký tự xuống dòng.

## Prompt 57 — 18:32 01/12/2026

```text
2 lần chạy lệnh vừa rồi không làm thay đổi gì đúng không
```

**Claude:**

Đúng, **không thay đổi gì.**

| Lệnh | Kết quả |
| --- | --- |
| `git checkout main` | Repo đang ở sẵn `main` nên git chỉ báo `Already on 'main'`, không đụng file nào |
| `git diff --stat` | Lệnh chỉ đọc, chỉ in ra danh sách khác biệt |
| `git diff README.md` | Bị lỗi ngay (không tìm thấy file từ thư mục `backend/`), không chạy gì |

Các lệnh mình chạy để kiểm (`git status`, `git log`, `git diff`, `git ls-files`, `git config`) cũng **chỉ đọc**.

Trạng thái `M` của các file là có từ trước, do khác ký tự xuống dòng và database thay đổi khi chạy app. Code EShop vẫn là bản còn lỗi như ban đầu.

## Prompt 58 — 18:34 01/12/2026

```text
chỉ cần chạy node server.js là database tự dựng lại đúng không
```

**Claude:**

**Đúng.** Chỉ cần chạy `node server.js` là database được dựng lại từ đầu.

**Vì sao:**
- Dòng 4 của `server.js` có `const db = require("./database");`, tức là mỗi lần khởi động, server nạp file `database.js`.
- Cuối `database.js` có lệnh gọi `initDatabase();`. Hàm này chạy ngay khi file được nạp:
  - `DROP TABLE IF EXISTS ...`: xóa hết các bảng cũ (users, products, orders, coupons…);
  - `CREATE TABLE ...`: tạo lại các bảng;
  - chèn lại dữ liệu mẫu (5 sản phẩm, tài khoản admin và test…).

Vì vậy lệnh `node database.js && node server.js` trong kịch bản là **thừa một bước**: dữ liệu bị dựng lại 2 lần. Chạy vậy không sai, chỉ là không cần.

**Cần lưu ý:**
- **Mỗi lần khởi động lại server là mất hết dữ liệu mới.** Ví dụ tài khoản XSS đăng ký lúc demo, đơn hàng vừa đặt hay sản phẩm vừa import đều biến mất.
  - Với phần của An thì đây là điều tốt: lần nào demo cũng bắt đầu từ đúng 5 sản phẩm, nên `' OR '1'='1` luôn ra đúng 5.
  - Phần của Hương có bước khởi động lại backend sau khi áp bản sửa, nên dữ liệu cũng sẽ được dựng lại. Bạn ấy nên biết điều này.
- **File `database.sqlite` vẫn báo `M` trong git** sau mỗi lần chạy, vì dữ liệu được ghi lại. Chuyện này bình thường, không ảnh hưởng gì.

## Prompt 59 — 11:13 02/12/2026

```text
Giờ tôi sẽ ôn vấn đáp phần của tôi. Hãy trả lời nhanh ngắn gọn. Ghi ra file:
- Giải thích ví dụ của Reflected và Stored XSS trong slide 17
```

**Claude:**

Mình đã ghi câu 1 vào `draft/On_van_dap_An.md`. Các câu sau mình ghi tiếp vào cùng file.

**Reflected XSS** (ví dụ ngoài EShop, nguồn PortSwigger)
- Trang tìm kiếm in lại nguyên văn chữ trên URL.
- Kẻ tấn công gửi link `/search?term=<script>...</script>`. Ai bấm vào thì trang in lại `<script>`, và script chạy trên máy người đó.
- Mã độc nằm **trong link**, không được lưu ở đâu.

**Stored XSS** (EShop, `App.jsx:27`)
- Trang in tên người dùng như HTML.
- Đăng ký tên chứa script thì tên **lưu vào database**, mỗi lần trang in lời chào là script chạy.
- `App.jsx:801` (địa chỉ giao hàng) cũng vậy, và script chạy trên máy admin.

**Khác nhau một câu:** Reflected đi theo link, phải bấm mới bị. Stored nằm sẵn trong database, ai mở trang cũng bị.

Trong file có thêm 3 câu hỏi phụ:
- Vì sao EShop không có ví dụ Reflected XSS?
- Vì sao dùng `<img onerror>` chứ không dùng `<script>`?
- Self-XSS là gì?

## Prompt 60 — 11:21 02/12/2026

```text
Tại sao Semgrep không đạt tiêu chí 3 và 4 trong slide 22
```

**Claude:**

Mình đã ghi câu 2 vào `draft/On_van_dap_An.md`.

**Tiêu chí 3 (theo dữ liệu từ ô nhập tới câu lệnh):**
- Bản miễn phí của Semgrep chỉ phân tích **trong một hàm**, theo đúng tài liệu Semgrep. Muốn lần theo dữ liệu qua nhiều hàm hay nhiều file thì phải dùng bản Pro.
- Rule của nhóm cũng chỉ nhìn **cách viết** (chuỗi SQL có `${`). Rule không biết biến đó đến từ người dùng hay là một hằng số.

**Tiêu chí 4 (nối chỗ lưu với chỗ hiển thị):**
- Với Stored XSS, chỗ lưu và chỗ in nằm ở 2 nơi khác nhau: tên được lưu ở API backend (`server.js`), rồi được in ở frontend (`App.jsx:27`).
- Semgrep không nối được 2 chỗ này. Vì vậy rule chỉ báo "chỗ này in HTML thô", không biết nội dung đó có phải do người dùng nhập vào hay không.

**Bù bằng gì:** đọc code để nối chỗ lưu với chỗ in, rồi chạy PoC (đăng ký tên có script, đăng nhập thấy script chạy).

**Vì sao vẫn chọn Semgrep:** các công cụ đạt tiêu chí 3 và 4 đều có điểm vướng.
- CodeQL phải học ngôn ngữ truy vấn riêng.
- Splendor chỉ dùng cho PHP.
- Graph.js không tìm SQL injection và XSS.

Semgrep đạt tiêu chí 1, 2, 5 và chạy ngay trên máy.

## Prompt 61 — 11:27 02/12/2026

```text
severerity trong slide 25 có phải mức độ nghiêm trọng không
```

**Claude:**

Có, nhưng mình phát hiện **chú thích số 3 trên ảnh slide 25 ("ERROR hiện là Blocking") chưa đúng**. Mình ghi cả hai ý vào file ôn tập:

Đúng, `severity` là **mức độ nghiêm trọng**. Mình đã ghi câu 3 vào `draft/On_van_dap_An.md`.

- **Người viết rule tự gán**, Semgrep không tự tính.
- **Các mức:** `INFO` (thấp), `WARNING` (trung bình), `ERROR` (cao).
- Rule SQL injection và XSS của nhóm là `ERROR`. Rule gửi lỗi SQL về client là `WARNING`.
- **Dùng để** sắp xếp và lọc finding (ví dụ `--severity ERROR`). Trên terminal, severity hiện bằng **số mũi tên** trước tên rule: `❯❯❱` là ERROR, `❯❯` là WARNING.

**Lưu ý: chú thích trên ảnh slide 25 ghi "ERROR hiện là Blocking" là chưa đúng.**
- Bằng chứng: trong output thật, rule `eshop-sql-error-leak` có severity `WARNING` nhưng vẫn hiện `Blocking`. Scan Summary ghi `20 (20 blocking)`, trong khi 15 finding là WARNING.
- "Blocking" nghĩa là finding sẽ **chặn merge** trong CI. Chạy trên máy không đăng nhập thì mọi finding đều là blocking, không phụ thuộc severity.
- Slide 18 ("mức `Blocking`") và slide 29 ("Mức `Blocking`") cũng dùng cách nói này. Câu sai là do mình giải thích sai ở bước trước.

Vì An đã chốt không sửa slide, nếu thầy hỏi thì trả lời:
> "Blocking là finding sẽ chặn merge khi chạy trong CI. Mức độ nghiêm trọng là severity, hiện bằng số mũi tên: 3 mũi tên là ERROR, 2 là WARNING."

## Prompt 62 — 11:31 02/12/2026

```text
tại sao trong output không hiện severity
```

**Claude:**

Mình đã ghi câu 4 vào `draft/On_van_dap_An.md`.

- **Output trên terminal được làm gọn cho người đọc.** Semgrep không in chữ `ERROR` hay `WARNING`, mà thể hiện bằng **số mũi tên** trước tên rule: `❯❯❱` là ERROR, `❯❯` là WARNING.
- **Muốn thấy chữ severity** thì xuất định dạng cho máy đọc:
  - `--json`: mỗi finding có trường `extra.severity`. Mình vừa chạy thử trên EShop: finding dòng 144 có `severity = ERROR`, còn `eshop-sql-error-leak` có `severity = WARNING`.
  - `--sarif`: định dạng chuẩn mà GitHub Code Scanning đọc được.
- **Chỉ muốn xem lỗi nặng:** thêm `--severity ERROR`.

**Trả lời ngắn khi bị hỏi:**
> "Terminal thể hiện severity bằng số mũi tên: 3 mũi tên là ERROR, 2 là WARNING. Muốn thấy chữ thì xuất `--json` hoặc `--sarif`."

## Prompt 63 — 11:35 02/12/2026

```text
giải thích các thành phần trong lệnh chạy
```

**Claude:**

Mình đã ghi câu 5 vào `draft/On_van_dap_An.md`.

```bash
MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src semgrep/semgrep:1.180.0 \
  semgrep scan --metrics=off --config p/owasp-top-ten \
  eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
```

| Thành phần | Ý nghĩa |
| --- | --- |
| `MSYS_NO_PATHCONV=1` | Chỉ cần trên Git Bash của Windows: không cho Git Bash tự đổi `/src` thành đường dẫn Windows |
| `docker run` | Chạy Semgrep trong container, máy không cần cài Semgrep |
| `--rm` | Xóa container khi chạy xong |
| `-v "$(pwd -W):/src"` | Gắn thư mục repo vào container ở `/src` để Semgrep đọc được code |
| `-w /src` | Lấy `/src` làm thư mục làm việc, nên các đường dẫn phía sau viết tương đối được |
| `semgrep/semgrep:1.180.0` | Image và **phiên bản cố định**, để lần nào chạy lại cũng ra cùng kết quả |
| `semgrep scan` | Lệnh quét |
| `--metrics=off` | Không gửi số liệu sử dụng về Semgrep |
| `--config p/owasp-top-ten` | Bộ rule dùng để quét. Đổi thành `scripts/semgrep_eshop_rules.yaml` để dùng rule của nhóm |
| `eshop-sut/backend ...` | 3 thư mục cần quét. Semgrep chỉ quét file được git theo dõi |

**Các tùy chọn khác đã dùng:**
- `--error`: có finding thì exit code là `1`, CI dựa vào đó để chặn merge.
- `semgrep --test`: chạy rule trên file mẫu có nhãn.
- `--json`: xuất kết quả có trường `severity`.

**Trả lời ngắn khi bị hỏi:**
> "Docker chạy Semgrep phiên bản cố định 1.180.0, gắn thư mục repo vào container, rồi `semgrep scan` quét 3 thư mục bằng bộ rule ghi sau `--config`."

## Prompt 64 — 11:41 02/12/2026

```text
mục metadata trong rule là gì
```

**Claude:**

Mình đã ghi câu 6 vào `draft/On_van_dap_An.md`.

**`metadata` là thông tin đi kèm rule, dùng để phân loại và tra cứu.**
- Mục này **không bắt buộc**.
- Nó **không ảnh hưởng** tới việc rule bắt được chỗ nào: bỏ đi thì rule vẫn báo đúng như cũ.

Ví dụ trong rule XSS của nhóm (dòng 48 đến 52):

| Trường | Ý nghĩa |
| --- | --- |
| `cwe` | Mã lỗi CWE, ví dụ CWE-79 là XSS, CWE-89 là SQL injection |
| `owasp` | Mục tương ứng trong OWASP Top 10:2025, ví dụ A05 Injection |
| `references` | Link tài liệu để đọc thêm |

**Dùng để làm gì:**
- Nhóm và phân loại finding trong báo cáo.
- Đi kèm vào output `--json` và `--sarif`, để công cụ khác (như GitHub) hiện nhãn CWE.
- Trên Registry, đây là thông tin để lọc rule theo OWASP hay Category. Rule ở đó thường có thêm `confidence`, `likelihood`, `impact`.

Output trên terminal **không in** phần `metadata`.

**Trả lời ngắn khi bị hỏi:**
> "metadata là thông tin phân loại như mã CWE, mục OWASP, link tham khảo. Không bắt buộc, không ảnh hưởng việc rule bắt lỗi."

## Prompt 65 — 11:43 02/12/2026

```text
danh sách 13 ruleset công khai nhóm đã thử
```

**Claude:**

Mình đã ghi câu 7 vào `draft/On_van_dap_An.md`. Nguồn là file triage W05 của Ngọc. Các lần quét dùng Semgrep 1.180.0, không đăng nhập, cùng 3 thư mục, và mỗi ruleset chạy riêng.

| Nhóm | Ruleset (số finding) |
| --- | --- |
| **Chung** | `p/default` (5), `p/security-audit` (3), `p/owasp-top-ten` (3) |
| **Ngôn ngữ, framework** | `p/javascript` (3), `p/nodejsscan` (7), `p/expressjs` (4, **có dòng 144**), `p/react` (0) |
| **Loại lỗi** | `p/sql-injection` (**0**), `p/xss` (**0**), `p/jwt` (3), `p/secrets` (3), `p/insecure-transport` (1), `p/eslint-plugin-security` (0) |

- **1 / 13:** chỉ `p/expressjs` bắt được dòng 144.
- **0 / 13:** không ruleset nào báo 4 chỗ `dangerouslySetInnerHTML`.
- `p/sql-injection` và `p/xss` ra 0 finding, vì phần lớn rule của chúng là bản Pro, phải đăng nhập mới chạy.
- Bỏ trùng thì còn 13 finding, trong đó 7 finding là cùng một khóa JWT.

**Trả lời ngắn khi bị hỏi:**
> "13 ruleset gồm 3 bộ chung, 4 bộ theo ngôn ngữ và framework, 6 bộ theo loại lỗi. Chỉ expressjs bắt được dòng 144."

## Prompt 66 — 11:44 02/12/2026

```text
pattern-regex là gì
```

**Claude:**

Mình đã ghi câu 8 vào `draft/On_van_dap_An.md`.

**`pattern-regex` là mẫu viết bằng regex (biểu thức chính quy).** Semgrep tìm theo **chữ** trong file, giống grep. Còn `pattern` thì khớp theo **cấu trúc code**: Semgrep hiểu đâu là hàm, đâu là biến.

Rule SQL của nhóm (dòng 33):
```
'`[^`]*\b(SELECT|INSERT|UPDATE|DELETE)\b[^`]*\$\{[^`]*`'
```

| Phần | Nghĩa |
| --- | --- |
| `` ` `` ở đầu và cuối | Một chuỗi backtick của JavaScript |
| `` [^`]* `` | Ký tự bất kỳ, nhưng vẫn ở trong chuỗi đó |
| `\b(SELECT\|INSERT\|UPDATE\|DELETE)\b` | Có từ khóa SQL |
| `\$\{` | Có `${`, tức là có biến được ghép vào |

Cả mẫu đọc là: **"chuỗi backtick có từ khóa SQL và có `${`"**, đúng kiểu dòng 144.

**Vì sao dùng regex:** câu SQL nằm trong một chuỗi. Với `pattern`, Semgrep coi cả chuỗi là một giá trị nên khó viết mẫu khớp vào nội dung bên trong.

**Nhược điểm:**
- Không biết biến có đến từ người dùng hay không, nên có thể báo nhầm.
- Khớp cả trong comment.
- Bỏ sót cách nối chuỗi bằng `+`.
- Dự án lớn nên dùng **taint mode** (theo dữ liệu từ `req.query` tới `db.all`).

**Trả lời ngắn khi bị hỏi:**
> "pattern-regex là mẫu bằng regex, tìm theo chữ như grep. Rule tìm chuỗi có SELECT và `${`. Dùng regex vì câu SQL nằm trong chuỗi, khó viết mẫu theo cấu trúc."

## Prompt 67 — 11:48 02/12/2026

```text
giải thích cách rule XSS phân biết được lỗi
```

**Claude:**

Mình đã ghi câu 9 vào `draft/On_van_dap_An.md`.

**Rule XSS phân biệt chỗ có lỗi qua 2 bước.**

**Bước 1: tìm mọi chỗ in HTML thô** (`pattern-either`)
- `dangerouslySetInnerHTML` là cách duy nhất để React in một chuỗi như HTML mà không escape. Vì vậy đây là dấu hiệu của XSS.
- Trong mẫu: `$EL` là thẻ bất kỳ, `...` bỏ qua các thuộc tính khác, `$X` là nội dung bất kỳ.
- Có 2 mẫu cho 2 kiểu thẻ: thẻ tự đóng `<span ... />` và thẻ có thẻ đóng `<td>...</td>`.

**Bước 2: loại chỗ an toàn** (`pattern-not`)
- Nếu `__html` là **chuỗi viết sẵn** (`"..."`) thì người dùng không sửa được, nên rule không báo.
- Những chỗ còn lại lấy nội dung từ **biến** (`user.name`, `search`, `errorHtml`, `o.shipping_address`), nên bị báo. Đó chính là 4 finding.

**Kiểm chứng:**
- File test có case `__html: "static safe text"` với nhãn `ok`, và rule không báo case đó.
- Bản sửa `<span>Chào, {user.name}</span>` không dùng `dangerouslySetInnerHTML`, nên rule cũng không báo.

**Giới hạn:**
- Rule không biết biến có thật sự đến từ người dùng hay không. Vì vậy vẫn phải đọc code và chạy PoC để xác nhận.
- `pattern-not` chỉ viết cho kiểu thẻ tự đóng. EShop không có trường hợp thẻ có thẻ đóng chứa chuỗi cố định, nên không ảnh hưởng.

**Trả lời ngắn khi bị hỏi:**
> "Rule tìm mọi chỗ dùng dangerouslySetInnerHTML, rồi loại chỗ nội dung là chuỗi viết sẵn. Chỗ còn lại lấy từ biến, có thể là dữ liệu người dùng, nên bị báo."

## Prompt 68 — 11:51 02/12/2026

```text
giải thích cách sửa lỗi XSS
```

**Claude:**

Mình đã ghi câu 10 vào `draft/On_van_dap_An.md`.

**Nguyên tắc:** nội dung người dùng phải được in ra **như chữ**, không phải như HTML.

**Cách sửa trong React:** bỏ `dangerouslySetInnerHTML`, in bằng `{...}`. React sẽ tự **escape**, tức là đổi `<` thành `&lt;`. Vì vậy `<img onerror=...>` chỉ hiện ra thành chữ, script không chạy.

| Chỗ | Sau khi sửa |
| --- | --- |
| `App.jsx:27` | `<span>Chào, {user.name}</span>` |
| `Home.jsx:64` | `<span>{search}</span>` |
| admin `App.jsx:801` | `<td>{o.shipping_address \|\| "Chưa cập nhật"}</td>` |
| `Home.jsx:71` | Chỉ in thông báo chung. Server cũng không gửi `err.message` về nữa (đây là phần sửa lỗi A10) |

- **Nếu thật sự cần hiện HTML:** làm sạch bằng DOMPurify trước khi in. EShop không cần, vì tên, từ khóa, địa chỉ đều là chữ thường.
- **Phòng thủ thêm:** kiểm tra dữ liệu khi lưu, và đặt CSP để chặn script lạ. Hai việc này chỉ là bổ sung, không thay được bước in như chữ.
- **Kiểm lại sau khi sửa:**
  1. Quét lại bằng rule XSS, phải ra 0 finding.
  2. Chạy lại PoC: lời chào hiện nguyên văn chữ, không còn banner đỏ.
- **Lưu ý:** nhóm giữ EShop ở bản còn lỗi để demo. Bản sửa XSS mới ghi trên slide 35 và trong file `poc_fix_comparison.md`, **chưa áp vào app**.

**Trả lời ngắn khi bị hỏi:**
> "Bỏ dangerouslySetInnerHTML, in bằng ngoặc nhọn để React tự escape, script hiện thành chữ. Sửa xong thì quét lại rule và chạy lại PoC."

## Prompt 69 — 21:46 04/12/2026

```text
kiểm tra xem còn công việc weekly nào nữa không, phần mình còn thêm sửa gì nữa không. Rồi hoàn thành w11 và push. Soạn PR để tôi duyệt
```

**Claude:**

Mình kiểm yêu cầu weekly và xem file W11 của các bạn khác trên `main` trước:

Mình đang rà các file còn ghi "3 rule". `scripts/README.md` (file của An) vẫn ghi 3 rule, nên sẽ sửa trên nhánh `an/w11`. Kiểm thêm User_Guide (bản tiếng Anh):

Bắt đầu hoàn thiện W11: chuyển sang `an/w11`, cập nhật theo `main` mới (vừa có thêm PR #50), rồi sửa `scripts/README.md`:

Giờ tạo minh chứng cho phần rule mới: chạy lại test và lần quét với 5 rule, lưu output vào thư mục minh chứng W11:

Minh chứng đã lưu: `Ran 5 rules on 25 files: 39 findings.`, test `4/4` và `1/1`, không có MSSV hay tên máy. Giờ xuất lại prompt log cho đủ tuần (28/11 đến hôm nay):
