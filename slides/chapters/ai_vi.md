---
marp: true
theme: default
paginate: true
backgroundColor: "#ffffff"
color: "#000000"
style: |
  section { font-size: 28px; }
  h1, h2 { color: #000000; }
  table { font-size: 22px; }
  pre { font-size: 18px; }
---

<!--
Bản tiếng Việt của slides/chapters/ai.md (chương 4: AI). Khớp từng slide với bản EN; sửa bản nào thì sửa luôn bản kia.
Giữ nguyên tiếng Anh: Lệnh, code, tên file, nhãn REAL / FALSE POSITIVE / NEED MORE INFO, thuật ngữ (prompt, finding, PoC, fix, Record & Playback, Data-driven, Checkpoints).
★ = slide dùng trên lớp (đường trình bày 15 phút).
-->

## ★ AI trong kiểm thử bảo mật: Làm được và không làm được gì

| AI làm được | AI không làm được |
| --- | --- |
| Gán nhãn REAL / FALSE POSITIVE / NEED MORE INFO cho từng finding của tool quét, kèm lý do trích đúng dòng code | Thấy phần code mình không đưa vào |
| Đối chiếu code với một yêu cầu viết sẵn (lỗi logic nghiệp vụ mà tool quét bỏ sót) | Chứng minh: Mọi nhãn chỉ là giả thuyết cho tới khi người kiểm lại |
| Soạn nháp request PoC hoặc bản fix | Thay tool quét: AI đọc output của tool quét |

- **Dùng khi:** Ngay sau khi quét, để triage; với quy tắc nghiệp vụ (A06), chỗ Semgrep và ZAP im lặng.
- **AI chính:** Claude (Claude Code). So sánh với ChatGPT và Gemini trên cùng một prompt.

<!-- Nguồn: User_Guide §1.4, §2.4, §4.4; scripts/ai_prompt_template.md (mục đích) -->

---

## AI: Bốn ý cần nắm trước

1. **Prompt template:** 4 prompt dùng lại trong `scripts/ai_prompt_template.md`: A = triage, B = nháp PoC, C = nháp fix, D = review logic nghiệp vụ.
2. **Input = finding + code thật** kèm `file:line`. Khi không đăng nhập, JSON của Semgrep thay code bằng chuỗi `"requires login"`, nên phải chép code vào lại.
3. **Nhãn tham chiếu:** Trước khi chấm AI, người gán nhãn cho cùng các finding đó (theo nhóm của NIST SP 500-297: Thật, không phải lỗi, chưa rõ, thật nhưng không đáng kể).
4. **Người kiểm cuối:** Output của AI là bản nháp. Thành viên nhóm kiểm lại với code hoặc với response thật của EShop.

<!-- Nguồn: User_Guide §2.4 bước 2, §4.4 bước 1; scripts/ai_triage/reference_labels.md -->

---

## AI, bước 1: Quét EShop với 13 ruleset Semgrep

Mục tiêu: Có finding thật để đưa cho AI (Git Bash, ở thư mục gốc repo).

```bash
OUT=admin/weekly/W05/23120061
for rs in default eslint-plugin-security expressjs insecure-transport javascript jwt nodejsscan \
          owasp-top-ten react secrets security-audit sql-injection xss; do
  MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src semgrep/semgrep:1.180.0 \
    semgrep scan --config p/$rs --metrics=off --json -o $OUT/semgrep_$rs.json \
    eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin
done
```

Kết quả mong đợi: 13 file JSON, mỗi ruleset một file. Chạy riêng từng ruleset để thấy ruleset nào tìm ra lỗi nào.

<!-- Nguồn: User_Guide §2.4 bước 1; kết quả admin/weekly/W05/23120061/semgrep_extended_triage.md -->

---

## AI, bước 2: Tạo input cho AI

```bash
python scripts/ai_triage/build_semgrep_input.py admin/weekly/W05/23120061/semgrep_*.json \
    --out scripts/ai_triage/semgrep_13_findings_input.md
```

- Script gộp 13 file, bỏ trùng và chép code thật kèm số dòng.
- Kết quả mong đợi: Một file Markdown có **13 finding không trùng, F1 đến F13**, không có nhãn của người.
- Quy tắc: Không dán secret, token, MSSV; mỗi prompt tối đa khoảng 20 finding; lưu mọi prompt và câu trả lời gốc vào `scripts/ai_triage/`.

<!-- Nguồn: User_Guide §2.4 bước 2 và mục Rules; scripts/ai_triage/semgrep_13_findings_input.md -->

---

## AI, lần chạy đầu: Gửi Prompt A

1. Mở chat **mới** hoặc phiên Claude Code mới, để AI chỉ thấy prompt của mình.
2. Dán Prompt A (`scripts/ai_prompt_template.md` §2) với `{TOOL_NAME}` = Semgrep, rồi dán file input.
3. Prompt A hỏi cho từng finding: Nhãn, lý do trích code, vị trí, OWASP / CWE (chỉ khi chắc), độ tin cậy, **người phải kiểm gì**.
4. Quy tắc trong prompt: Chỉ dùng code được đưa; thiếu bằng chứng thì trả NEED MORE INFO và nói thiếu gì; không bịa CVE, tên file, số dòng.

Nguyên văn đã gửi: `scripts/ai_triage/promptA_sent_verbatim.txt`.

<!-- Nguồn: User_Guide §3.3; scripts/ai_prompt_template.md §2 -->

---

## AI, lần chạy đầu: Đọc câu trả lời

| ID | Finding | Nhãn của AI | Tham chiếu | Lý do |
| --- | --- | --- | --- | --- |
| F10 | `tainted-sql-string`, `server.js:144` | REAL | REAL | `req.query.search` đi thẳng vào chuỗi SQL |
| F8 | Timing attack, `server.js:103` | FALSE POSITIVE | FP | `token == null` so với `null`, không phải so secret |
| F3 | Thiếu middleware CSRF, `server.js:7` | FALSE POSITIVE | FP | Token gửi trong header `Authorization`, không nằm trong cookie |

- Khoảng **52 giây** cho 13 finding; nhãn khớp tham chiếu **11/11** finding được chấm (F5, F13 là "thật nhưng không đáng kể", không chấm).
- Cột **Human check** chính là danh sách việc mình phải làm.

<!-- Nguồn: User_Guide §3.3; scripts/ai_triage/promptA_claude_output.md; reference_labels.md -->

---

## ★ AI, nâng cao 1: Review logic nghiệp vụ (Prompt D)

Input: Yêu cầu coupon FR-09 (`eshop-sut/README.md` dòng 110–138) + các handler coupon `server.js:362–454`.

| Lỗi coupon | Semgrep | ZAP baseline | AI (Prompt D) |
| --- | --- | --- | --- |
| #39 Ngưỡng tối thiểu dùng `>` thay vì `>=` | ✗ | ✗ | ✓ |
| #40 Công thức giảm giá % sai | ✗ | ✗ | ✓ |
| #41 Không cần đăng nhập; kiểm lượt dùng theo `user_id` client gửi | ✗ | ✗ | ✓ |
| #42 Chỉ ghi lượt dùng nếu client tự gọi `/api/coupon-usage` | ✗ | ✗ | ✓ |

Khoảng **40 giây**, không có nhận định sai. Không tìm ra #38 (checkout tin tổng tiền client gửi): Handler đó không có trong input. Khi được đưa handler checkout cùng FR-08 (6/11), AI tìm ra #38 trong khoảng 27 giây.

<!-- Nguồn: User_Guide §4.4 bước 3, §5 dòng 6; scripts/ai_triage/promptD_fr09_claude_output.md -->

---

## AI, nâng cao 2: Kiểm bằng request thật

Request khai thác do AI đưa ra chỉ là giả thuyết. Gửi lại trên EShop chạy local (PowerShell, server đang chạy):

```powershell
$base = "http://localhost:3000"
Invoke-RestMethod -Method Post -Uri "$base/api/apply-coupon" -ContentType "application/json" `
  -Body '{"code":"SAVE10","total_amount":500000}'
```

Kết quả: `success: True`, `discount_amount: -4500000`, `final_amount: 5000000`. Không đăng nhập, không `user_id`: Xác nhận #40 và #41. Cùng request với `total_amount` 300000 (= mức tối thiểu): `HTTP 400`, xác nhận #39.

<!-- Nguồn: docs/audit/A06_A09_SSRF.md §1 (bảng PoC và lệnh); ảnh admin/weekly/W05/23120061/01_, 02_ -->

---

## AI, nâng cao 3: Fix AI so với fix thật (Prompt C)

Finding: SQL injection tại `server.js:144`.

| | Fix AI | Fix thật (An) |
| --- | --- | --- |
| Gốc lỗi | Bind từ khóa tìm kiếm thành tham số | Giống |
| Thông báo lỗi | Thông báo chung thay cho lỗi SQL | Giống |
| Log phía server | Không có | Có giữ |
| Fix có chạy đúng không? | "Checkpoint của PoC giờ sẽ fail": Chỉ là dự đoán, chưa chạy | Chạy trên database thật: `'iPhone'` ra 1 dòng; `' OR '1'='1` và payload UNION ra 0 dòng |

Lần chạy này AI đọc được repo, nên không dùng trong phần so sánh agent.

<!-- Nguồn: User_Guide §4.4 bước 5; scripts/ai_triage/demo_n04_promptC_sqli_output.md; scripts/poc_fix_comparison.md §3.1 -->

---

## AI: Record & Playback, Data-driven, Checkpoints

| Phần | Cách làm với AI | File |
| --- | --- | --- |
| Record & Playback | Lưu nguyên văn prompt đã gửi, gửi lại y hệt cho các agent khác | `promptA_sent_verbatim.txt` |
| Data-driven | Một template, nhiều input: 13 finding Semgrep, rồi 4 alert ZAP, không sửa Prompt A | `semgrep_13_findings_input.md`, `promptA_zap_filled.txt` |
| Checkpoints | Chấm từng câu trả lời theo nhãn tham chiếu: Mức đồng thuận, kết luận ngược, mã sai, thông tin bịa | `comparison_6_runs.md` |

<!-- Nguồn: User_Guide §4.4 bước 2; scripts/ai_triage/ (các file trên); demo_n05_promptA_zap_output.md -->

---

## AI: Cùng prompt, sáu cách chạy

| Tiêu chí (11 finding được chấm) | Claude | Claude + skill | ChatGPT 6 Plus | ChatGPT Free | Gemini 3.1 Pro | Gemini 4 Argon |
| --- | --- | --- | --- | --- | --- | --- |
| Đồng thuận với tham chiếu | 11/11 | 10/11 | 10/11 | 10/11 | 10/11 | 10/11 |
| Kết luận ngược | 0 | 0 | 0 | 0 | 0 | 0 |
| Cặp OWASP 2025 / CWE sai | 3 | n/a | 1 | 9 | 9 | 1 |
| Bịa dòng, file hoặc CVE | 0 | 0 | 0 | 0 | 0 | 0 |

- Mọi chỗ lệch đều là NEED MORE INFO do thiếu code, không phải kết luận sai.
- Mỗi cách chạy một lần: Đây là mô tả các lần chạy này, không phải xếp hạng model.

<!-- Nguồn: User_Guide §4.4 bước 2; scripts/ai_triage/comparison_6_runs.md. Skill = Trail of Bits vulnerability-triage-brocards 0.1.3 -->

---

## Khi AI đánh lừa (1): Nói quá chắc, ghi sai mã

| Bước | Trên EShop |
| --- | --- |
| **AI nói** | Finding gọi HTTP tới localhost là "an toàn" (4/6 lần chạy, khẳng định tuyệt đối) |
| **Thực tế** | "Thật nhưng không đáng kể": Rủi ro thấp trong script test cục bộ này (`test_profile.js:6`); các môi trường khác chưa kiểm, nên chưa chứng minh được "luôn an toàn" |
| **AI nói** | Mục OWASP 2025 + CWE cho từng finding |
| **Thực tế** | Cả 5 lần chạy có ghi mã đều có ít nhất một cặp sai; với output ZAP, 2/4 cặp sai |
| **Cách phòng** | Chấm AI theo nhãn tham chiếu đã duyệt; tra từng mã trên top10.owasp.org |

<!-- Nguồn: User_Guide §5 dòng 8; scripts/ai_triage/demo_n05_promptA_zap_output.md -->

---

## Khi AI đánh lừa (2): Chỉ tốt bằng input

| Bước | Trên EShop |
| --- | --- |
| **AI nói** | NEED MORE INFO, hoặc không nói gì |
| **Thực tế** | Mọi chỗ lệch đều do thiếu code. Không lần chạy nào thấy race condition trên bộ đếm khóa đăng nhập (`server.js:35`, `:54`, `:60`, CWE-362): Input bỏ qua các dòng đó. Người phát hiện ra nhờ đọc cả hàm. Prompt D bỏ sót #38 cũng vì lý do này, và tìm ra ngay khi được thêm handler checkout |
| **Cách phòng** | Đưa nguyên hàm; coi NEED MORE INFO là "phải đi xem", không bao giờ coi là "an toàn" |

<!-- Nguồn: User_Guide §5 dòng 9, §4.4 bước 3; scripts/ai_triage/reference_labels.md §2.1 -->

---

## Video: AI triage trên EShop

Tóm tắt: <!-- TODO video link --> 2–3 dòng, viết sau khi dựng video.

Link: <!-- TODO video link -->

| Thời điểm | Đoạn | Nội dung |
| --- | --- | --- |
| <!-- TODO --> | Khái niệm | Prompt template, input, nhãn tham chiếu |
| <!-- TODO --> | Setup | Quét 13 ruleset và script tạo input |
| <!-- TODO --> | Demo đơn giản | Prompt A trên 13 finding Semgrep |
| <!-- TODO --> | Demo phức tạp | Prompt D trên luật coupon + kiểm bằng request thật |
| <!-- TODO --> | Data-driven | Cùng Prompt A trên alert ZAP |
| <!-- TODO --> | Khi AI không xử lý được | Thiếu code, ghép sai OWASP/CWE |

<!-- Link và timestamp điền CN 15/11 sau khi video lên YouTube (slides/Khung_deck.md §4) -->
