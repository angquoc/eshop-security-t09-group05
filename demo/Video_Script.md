# Kịch bản video demo bản cuối: Group05 T09 Security Testing (SAST / DAST)

**Điều phối video:** Hồ Thùy Hương (23120046).  
**Bản nháp:** 13/11/2026, chờ Hương review, sau đó An và Ngọc tự duyệt lại phần của mình.
**Căn cứ:** `admin/Yeu_cau_mon_hoc.md` (mục 1, 2, quyết định 29/10 và họp 3/11), `admin/Roadmap_W06-W12.md` (phụ lục C), `slides/Khung_deck.md` §3, các chương slide `slides/chapters/{intro,semgrep,zap,ai}.md` (nhánh `ngoc/chapter-tools`, 12/11).
**Thay cho:** `demo/Kich_ban_quay_video.md` (kịch bản 1 video 7:23 của Lần 2, giữ lại làm bản ghi).

---

## 0. Quy ước chung

### 0.1 Nội dung video cần truyền tải

Giả định người xem chưa từng dùng tool, xem xong phải **tự làm lại được trên EShop và hiểu vì sao mỗi bước cho ra kết quả đó**. Vì vậy mỗi video theo cùng một khuôn mẫu như sau:

1. **Mục tiêu:** Xem xong video này bạn làm được gì và tại sao bạn lại cần phải thực hiện bước này.
2. **Kiến thức nền tảng:** Chỉ những khái niệm cần cho video này, giải thích bằng diagram, khái niệm khi cần thiết.
3. **Các bước:** Mỗi bước gồm *làm gì* (lệnh, thao tác), *vì sao làm* và *kết quả có ý nghĩa là gì* (đọc con số, dòng output).
4. **Tóm tắt (1 câu) + video tiếp theo.**

Lời đọc ngắn: Mỗi cảnh 15–45 từ, một ý mỗi câu. Người xem chỉ cần nắm "làm gì, vì sao, thấy gì".

### 0.2 Đáp ứng yêu cầu

| Yêu cầu | Nguồn | Kịch bản đáp ứng ra sao |
| --- | --- | --- |
| Nhiều video bao gồm: Setup, khái niệm, demo đơn giản, demo phức tạp, tool không xử lý được, data-driven | Yêu cầu bổ sung 24/10 (mục 2.2) | Mỗi tool 6 video riêng, đúng 6 loại, số thứ tự `01`–`06` theo mục của chương slide |
| Người mới tự làm theo được | Yêu cầu GV (mục 1), quyết định 29/10 | Tốc độ thường; lệnh chép từ slide; mỗi bước có "Why"; diagram cho khái niệm |
| Có cài đặt, demo riêng từng phần, dùng làm dự phòng | Họp 3/11 | Video `02_setup` cho mỗi tool; mỗi video xem độc lập được |
| Phần lý thuyết dự phòng cho nhóm T09 kia | Quyết định 29/10 | `theory_01_security_testing_basics` + video `01_concepts` của từng tool |
| Slide tóm tắt từng video | Yêu cầu bổ sung (mục 2.3) | Mỗi video có dòng "Tóm tắt cho slide" để Ngọc dán vào slide video |
| Failure Modes (thiếu bị trừ tự động) | Seminar_Guide, đề T09 | Video `06_failure_modes` cho mỗi tool, ≥ 2 trường hợp có bằng chứng EShop |
| Rule of pairing: 1 tool truyền thống + 1 AI | Đề T09 | Chuỗi Semgrep/ZAP rồi AI đọc output của chính hai tool đó |
| Nền trắng chữ đen, thuyết minh rõ, tiếng Anh | Yêu cầu chung | Mục 0.5; lời đọc tiếng Anh bằng TTS |
| Sửa câu sai của video cũ | Roadmap phụ lục C | #42 ghi "confirmed by reading the code" (`ai_04`) |

### 0.3 Quy định cho tên video và playlist

- **Tên file:** `<tool>_<nn>_<type>.mp4`, `nn` theo thứ tự xem. Ví dụ `zap_03_simple_demo.mp4`.
- **Tiêu đề YouTube:** `Group05 T09 <Tool> <n>/6: <Type>, <nội dung>`. Ví dụ `Group05 T09 ZAP 3/6: Simple demo, baseline scan on EShop`.
- **Playlist** `Group05 T09 Security Testing (SAST / DAST)`, theo thứ tự: `theory_01` → Semgrep 1–6 → ZAP 1–6 → AI 1–6 (cùng thứ tự chương trong deck).
- **Clip thô** (gửi Hương): `<tên video>_s<số cảnh>.mp4`, ví dụ `zap_03_simple_demo_s2.mp4`; chỉ cảnh `[REC]` mới cần quay.

| Video | Người quay | Bám slide | Thời lượng ước |
| --- | --- | --- | --- |
| `theory_01_security_testing_basics` | Ngọc (gần như toàn animation) | `intro.md` | 4:00 |
| `semgrep_01_concepts` | An | `semgrep.md` mục 1 | 2:30 |
| `semgrep_02_setup` | An | mục 2 | 2:00 |
| `semgrep_03_simple_demo` | An | mục 3 | 3:00 |
| `semgrep_04_complex_demo` | An | mục 4 | 4:00 |
| `semgrep_05_data_driven` | An | mục 5 | 3:00 |
| `semgrep_06_failure_modes` | An | mục 6 | 2:30 |
| `zap_01_concepts` | Hương | `zap.md` mục 1 | 3:00 |
| `zap_02_setup` | Hương | mục 2 | 2:30 |
| `zap_03_simple_demo` | Hương | mục 3 | 3:30 |
| `zap_04_complex_demo` | Hương | mục 4 | 4:30 |
| `zap_05_data_driven` | Hương | mục 5 | 3:00 |
| `zap_06_failure_modes` | Hương | mục 6 | 2:30 |
| `ai_01_concepts` | Ngọc | `ai.md` mục 1 | 2:30 |
| `ai_02_setup` | Ngọc | mục 2 | 3:00 |
| `ai_03_simple_demo` | Ngọc | mục 3 | 3:00 |
| `ai_04_complex_demo` | Ngọc | mục 4 | 4:30 |
| `ai_05_data_driven` | Ngọc | mục 5 | 3:00 |
| `ai_06_failure_modes` | Ngọc | mục 6 | 2:30 |

### 0.4 Hai loại cảnh

| Ký hiệu | Là gì | Ai làm |
| --- | --- | --- |
| `[ANIM]` | Hình động: diagram, bảng, chữ. **Không** vẽ lại terminal hay trình duyệt | Hương dựng (Remotion, agent sinh hình theo diagram trong file này) |
| `[REC]` | Quay màn hình thật trên EShop local, không tiếng | Người quay của video đó |

Mọi cảnh đều có lời đọc tiếng Anh bằng TTS (Edge `en-US-AndrewNeural`). Mỗi bước demo có một dòng bên dứoi tóm tắt được những ý quan trọng (bước đó đang làm gì/ tại sao lại cần thực hiện bước đó/ kết quả cho ra có ý nghĩa gì).

### 0.5 Chuẩn quay (cho mọi cảnh `[REC]`)

- OBS 1920×1080, 30 fps, MP4, **tắt mic**.
- Terminal và editor theme sáng, font ≥ 20; trình duyệt zoom 125%.
- **Tốc độ thường.** Gõ lệnh hoặc dán lệnh rồi **dừng 3 giây trước khi Enter** để người xem đọc; dừng 3 giây ở kết quả. Đoạn chờ dài (Docker pull, quét) thì cắt đi khi dựng, không tua nhanh phần thao tác.
- Chỉ quay trên EShop local, dữ liệu seed; reseed trước khi quay (`node database.js` trong `eshop-sut/backend`).
- Không để lộ token, khóa, MSSV trên màn hình: Gán vào biến, không `echo`.
- Gửi kèm mỗi clip 1–2 dòng: Clip cho thấy gì, con số nào. **Lời đọc chỉ được nói con số mà clip cho thấy**; nếu lần quay ra số khác số trong kịch bản, ghi lại số thật để sửa lời đọc.

---

## 1. Ngọc: Lý thuyết chung + AI

### 1.0 `theory_01_security_testing_basics`: Security testing basics (4:00)

**Mục tiêu:** Người xem biết security testing tìm gì, 6 nguyên lý bảo mật, SAST và DAST khác nhau ở đâu, và playlist này dẫn đi đâu.
**Tóm tắt cho slide:** Why security testing, the six security principles with an EShop example each, SAST vs DAST vs IAST vs SCA, and where AI fits. Backup for the shared theory part.

```mermaid
flowchart LR
  Code["Source code"] -->|"SAST reads it, app not running"| S["Semgrep"]
  App["Running app"] -->|"DAST attacks it over HTTP"| D["OWASP ZAP"]
  Libs["Third-party libraries"] -->|"SCA checks known CVEs"| C["npm audit"]
  S --> F["Findings"]
  D --> F
  F -->|"AI reads findings + code"| AI["Claude: label, PoC draft, fix draft"]
  AI -->|"every label is a hypothesis"| H["Human checks with a real request"]
```

**1. [ANIM] Câu hỏi mở đầu** (~25 s)
Hình: Request `POST /api/checkout {"total_amount": 1}` → "Checkout successful" → đơn hàng tổng 1. Bên dưới: Semgrep 0 findings, ZAP baseline 0 alerts.
> "A logged-in user sends a checkout request with their own total: one. EShop saves an order that costs one. Semgrep and the ZAP baseline both stayed silent. So which tool finds which bug, and what must you still check by hand?"

**2. [ANIM] Security testing là gì** (~25 s)
Hình: 3 chữ: Assets → Threats and weaknesses → Risk → Fix.
> "Security testing is non-functional testing that uncovers vulnerabilities, threats and risks. The goal is simple: Find the bug before an attacker does, then drive the fix."

**3. [ANIM] Tìm ra mới là nửa dễ** (~30 s)
Hình: 13 findings tách thành 9 real (3 root causes), 2 false positives, 2 real but insignificant.
Why: *A tool's count is not the number of bugs.*
> "On EShop, thirteen Semgrep rulesets gave thirteen findings. Nine were real, but they came from only three root causes. Two were false positives. So the core skill is triage: Real, false positive or need more info, then prove the real ones."

**4. [ANIM] 6 nguyên lý bảo mật** (~60 s, mỗi dòng hiện lần lượt)
Hình: Bảng 6 nguyên lý, mỗi dòng 1 ví dụ EShop (slide "Six security principles").
> "Six principles, each broken somewhere in EShop. Confidentiality: Any order can be read without login. Integrity: Checkout stores the client's total. Authentication: The JWT key is in the source, so anyone can forge a login. Authorization: No route checks the role. Availability: Two wrong passwords lock an account for three minutes. Non-repudiation: No security event is logged."

**5. [ANIM] SAST, DAST, IAST, SCA và AI** (~50 s)
Hình: Diagram trên, mỗi nhánh sáng lên khi đọc tới.
Why: *Each approach sees a different part of the system, so each misses a different part.*
> "SAST reads source code at rest; we use Semgrep. DAST attacks the running app over HTTP; we use OWASP ZAP. IAST combines both inside the app, and SCA checks third-party libraries. AI sits on top: It reads the scanners' output plus the code. Its labels are hypotheses until a person checks them."

**6. [ANIM] OWASP Top 10:2025 và phạm vi nhóm** (~25 s)
Hình: Danh sách A01–A10, tô đậm A01, A05, A06, A09, A10 (+ SSRF trong A01).
> "We use OWASP Top 10, 2025 edition. Our group covers A01 Broken Access Control, A05 Injection, A06 Insecure Design, A09 Logging and A10 Exceptional Conditions. The other T09 team covers the rest."

**7. [ANIM] Tester, developer, SOC** (~25 s)
> "A tester finds weaknesses and proves the real ones. A developer fixes the root cause, not one payload. A SOC watches production, which needs security logs. Remember: A static finding without a proof of concept is only a hypothesis."

**8. [ANIM] Cách xem playlist** (~15 s)
Hình: 3 cột Semgrep / ZAP / AI, mỗi cột 6 ô 01–06.
> "Each tool has six short videos: Concepts, setup, a simple demo, a complex demo, data-driven testing, and the cases the tool cannot handle. Start with Semgrep."

---

### 1.1 `ai_01_concepts`: What AI can and cannot do (2:30)

**Mục tiêu:** Biết AI làm được gì và không làm được gì trong security testing, và 4 khái niệm dùng trong 5 video sau.
**Tóm tắt cho slide:** AI labels scanner findings and reviews code against business rules, but cannot see code it was not given and cannot prove anything. Four ideas: Prompt template, input, reference labels, human in the loop.

```mermaid
flowchart LR
  A["Scanner findings<br/>(Semgrep, ZAP)"] --> P["Prompt template<br/>A triage, B PoC, C fix, D logic"]
  K["Real code with file:line"] --> P
  P --> AI["AI answer<br/>REAL / FP / NEED MORE INFO"]
  AI --> R{"Matches the human<br/>reference label?"}
  R -->|"yes"| V["Confirm with a real request"]
  R -->|"no"| G["Go and read the code"]
```

**1. [ANIM] AI làm được / không làm được** (~40 s)
Hình: Bảng 2 cột (slide "What it can and cannot do").
> "AI can label each scanner finding as real, false positive or need more info, with a reason that quotes the code. It can check code against a written requirement, and draft a PoC or a fix. It cannot see code you did not give it, and it cannot prove anything."

**2. [ANIM] Khi nào dùng** (~20 s)
Why: *AI is fastest right after a scan, and it covers business rules that scanners have no rule for.*
> "Use it right after a scan, to triage. And use it on business rules, where Semgrep and ZAP stay silent. Our main AI is Claude, compared with ChatGPT and Gemini on the same prompt."

**3. [ANIM] Ý 1: Prompt template** (~20 s)
> "One: A prompt template. Four reusable prompts: A for triage, B for a PoC draft, C for a fix draft, D for a business-logic review. The same text is reused, so results can be compared."

**4. [ANIM] Ý 2: Input = finding + code thật** (~25 s)
Why: *Without login, Semgrep's JSON hides the code ("requires login"), and the AI would guess.*
> "Two: The input is the finding plus the real code, with file and line. Without login, Semgrep's JSON replaces the code with 'requires login', so we add the code back. Otherwise the AI can only guess."

**5. [ANIM] Ý 3: Nhãn tham chiếu** (~20 s)
> "Three: Reference labels. Before judging any AI, a person labels the same findings, using the NIST categories: Real, not a weakness, unknown, true but insignificant."

**6. [ANIM] Ý 4: Human in the loop** (~20 s)
Hình: Diagram trên chạy hết vòng.
> "Four: Human in the loop. AI output is a draft. A team member checks it against the code or a real EShop response. Next video: Preparing the input."

---

### 1.2 `ai_02_setup`: Build the AI input (3:00)

**Mục tiêu:** Tạo được file input gồm 13 finding thật của EShop, sẵn sàng gửi cho AI.
**Tóm tắt cho slide:** Scan EShop with 13 Semgrep rulesets, merge the 13 JSON files into one input with real code (13 unique findings, F1 to F13), and the safety rules for prompts.

```mermaid
flowchart LR
  R["13 rulesets"] -->|"one docker run each"| J["13 JSON files"]
  J -->|"build_semgrep_input.py"| M["semgrep_13_findings_input.md<br/>F1..F13 + code"]
  M --> P["Prompt A (next video)"]
```

**1. [REC] Mở prompt template** (~30 s)
Hình: Mở `scripts/ai_prompt_template.md`, cuộn qua Prompt A–D.
Why: *Everyone in the team sends the same text, so answers can be compared.*
> "First, open the shared prompt template. Each prompt has placeholders in braces, like TOOL_NAME. We never rewrite the prompt for one run; we only fill the placeholders."

**2. [REC] Quét 13 ruleset** (~45 s, cắt đoạn chờ)
Hình: Dán vòng lặp `for rs in ...` (slide "AI, step 1"), Enter, kết quả: `ls` ra 13 file `semgrep_*.json`.
Why: *One run per ruleset shows which ruleset finds what.*
> "Next, real findings. This loop runs Semgrep once per ruleset, thirteen rulesets, and saves each result as JSON. Separate runs show which ruleset finds what. We get thirteen JSON files."

**3. [REC] Ghép input** (~40 s)
Hình: Chạy `python scripts/ai_triage/build_semgrep_input.py ... --out scripts/ai_triage/semgrep_13_findings_input.md`; mở file kết quả, chỉ F1 và đoạn code có số dòng.
Why: *Duplicates are removed and the real code is copied in, so the AI reads code instead of guessing.*
> "This script merges the thirteen files, drops duplicates and copies the real code with line numbers. The result: One Markdown file with thirteen unique findings, F1 to F13. Notice there are no human labels in it, so the AI is not led."

**4. [ANIM] Luật an toàn** (~30 s)
Hình: 3 dòng: No secrets, tokens, student IDs; ≤ 20 findings per prompt; save every prompt and raw answer.
> "Three rules before sending anything. Never paste secrets, tokens or student IDs. Send at most about twenty findings per prompt. And save every prompt and raw answer in the repo, so anyone can replay it. Next: Sending Prompt A."

---

### 1.3 `ai_03_simple_demo`: Prompt A on 13 Semgrep findings (3:00)

**Mục tiêu:** Gửi Prompt A, đọc câu trả lời, biết việc nào người phải kiểm.
**Tóm tắt cho slide:** A new Claude session receives Prompt A with the 13 findings; in about 52 s it labels each one. Labels match the human reference on 11/11 scored findings; the "Human check" column becomes the tester's to-do list.

**1. [REC] Mở phiên mới** (~20 s)
Why: *A new session sees only your prompt, so nothing from earlier work leaks into the answer.*
> "Open a new chat or a new Claude Code session. A fresh session sees only your prompt, so earlier work cannot influence the answer."

**2. [REC] Dán Prompt A + input** (~40 s)
Hình: Dán Prompt A với `{TOOL_NAME}` = Semgrep, rồi nội dung `semgrep_13_findings_input.md`; dừng ở phần luật của prompt.
Why: *The rules stop the AI from inventing CVEs, files or lines.*
> "Paste Prompt A with Semgrep as the tool name, then the input file. For each finding it asks for a label, a reason quoting the code, OWASP and CWE only if confident, and what a human must check. It also forbids invented CVEs, files or lines."

**3. [REC] Câu trả lời** (~30 s)
Hình: Kết quả hiện ra, ghi thời gian (~52 s).
> "The answer arrives in about fifty-two seconds. One block per finding."

**4. [REC + ANIM] Đọc 3 finding mẫu** (~60 s)
Hình: Chỉ F10, F8, F3 trong câu trả lời; animation đặt cạnh nhãn tham chiếu.
Why: *Compare every label with the code, not with how confident the wording sounds.*
> "F10, SQL built from a string at server line 144: Real, because the search parameter goes straight into the query. F8, a timing attack: False positive, because the token is compared with null, not with a secret. F3, missing CSRF protection: False positive, because the token travels in a header, not a cookie."

**5. [ANIM] Kết quả và việc tiếp theo** (~30 s)
Hình: 11/11 khớp; F5, F13 không chấm; cột "Human check" thành checklist.
> "Labels matched the human reference on eleven of eleven scored findings. Read the 'Human check' column as your to-do list: Each real label still needs a request on EShop. Next, the AI finds bugs no scanner reports."

---

### 1.4 `ai_04_complex_demo`: Business logic, real request, AI fix (4:30)

**Mục tiêu:** Dùng Prompt D tìm lỗi logic mà Semgrep và ZAP bỏ sót, xác nhận bằng request thật, so fix AI với fix thật.
**Tóm tắt cho slide:** Prompt D reads coupon requirement FR-09 and its handlers: 4 flaws (#39 to #42) in about 40 s that Semgrep and the ZAP baseline missed. A real request confirms #39 to #41; #42 is confirmed by reading the code. Prompt C's fix is compared with An's real fix.

```mermaid
flowchart LR
  REQ["Requirement FR-09<br/>(README 110-138)"] --> D["Prompt D"]
  CODE["Coupon handlers<br/>server.js 362-454"] --> D
  D --> H["4 hypotheses #39-#42"]
  H -->|"PowerShell request"| OK["#39, #40, #41 confirmed"]
  H -->|"read the code"| OK2["#42 confirmed by code"]
```

**1. [ANIM] Vì sao scanner không thấy lỗi logic** (~30 s)
Why: *A business rule lives in a requirement document; scanners never read it.*
> "Scanners match code patterns. A coupon rule like 'minimum order of three hundred thousand' lives in the requirements, not in a pattern. So we give the AI both: The requirement and the code."

**2. [REC] Gửi Prompt D** (~50 s)
Hình: Mở `scripts/ai_triage/promptD_fr09_*`: Phần FR-09 (README dòng 110–138) + `server.js:362–454`; gửi trong phiên mới.
> "Prompt D gets coupon requirement FR-09, lines 110 to 138 of the README, and the coupon handlers, server lines 362 to 454. It asks: Where does the code break the requirement?"

**3. [REC + ANIM] Kết quả** (~40 s)
Hình: Câu trả lời; animation bảng #39–#42 với Semgrep ✗, ZAP ✗, AI ✓.
> "In about forty seconds, four flaws. The minimum check uses greater-than instead of greater-or-equal. The percent formula is wrong. There is no login, and usage is checked by a user id the client sends. And usage is recorded only if the client calls a second endpoint. Semgrep and the ZAP baseline found none of them."

**4. [REC] Xác nhận bằng request thật** (~60 s)
Hình: PowerShell, lệnh `Invoke-RestMethod` (slide "AI, advanced 2") với `total_amount` 500000, rồi 300000.
Why: *An AI finding is a hypothesis until a real request shows the behaviour.*
> "Every AI claim is a hypothesis, so we replay it on a local EShop. No login, no user id, total five hundred thousand: Success, with a discount of minus four million five hundred thousand. Flaws 40 and 41 confirmed. With exactly the minimum, three hundred thousand: HTTP 400. Flaw 39 confirmed. Flaw 42 we confirmed by reading the code."

**5. [ANIM] Giới hạn của input** (~20 s)
> "Prompt D missed the client-trusted checkout total, flaw 38, because that handler was not in the input. Given the checkout handler, it found it in about twenty-seven seconds."

**6. [REC + ANIM] Fix AI vs fix thật (Prompt C)** (~60 s)
Hình: `scripts/ai_triage/demo_n04_promptC_sqli_output.md` cạnh `scripts/poc_fix_comparison.md` §3.1; animation bảng so sánh.
Why: *A fix is only accepted after a real run shows the attack no longer works.*
> "Prompt C drafts a fix for the SQL injection at line 144. Same root-cause fix as An's: A bound parameter and a generic error. But the AI drops the server-side log, and it only predicts that the PoC now fails. An's fix was run on the real database: The normal search returns one row; both injection payloads return zero."

---

### 1.5 `ai_05_data_driven`: One prompt, many inputs (3:00)

**Mục tiêu:** Áp 3 phần môn yêu cầu (Record & Playback, Data-driven, Checkpoints) cho AI; thấy cùng prompt chạy trên output ZAP.
**Tóm tắt cho slide:** The exact prompt is saved and replayed unchanged; the same Prompt A runs on 4 ZAP alerts with no change; each answer is scored against the reference labels. Six setups: 0 opposite conclusions.

**1. [ANIM] 3 phần với AI** (~30 s)
Hình: Bảng R&P / Data-driven / Checkpoints (slide "AI: Record & Playback...").
> "Three parts the course asks for. Record and playback: The exact prompt is saved and replayed unchanged. Data-driven: One template, many inputs. Checkpoints: Every answer is scored against the reference labels."

**2. [REC] Record & Playback** (~30 s)
Hình: Mở `scripts/ai_triage/promptA_sent_verbatim.txt`.
Why: *Replaying the identical text is the only fair way to compare agents.*
> "This file is the exact text we sent. Replaying it unchanged on other agents is the only fair comparison."

**3. [REC] Data-driven: Prompt A trên alert ZAP** (~50 s)
Hình: Mở `scripts/ai_triage/promptA_zap_filled.txt`: Chỉ `{TOOL_NAME}` = OWASP ZAP và input là 4 alert; mở câu trả lời `demo_n05_promptA_zap_output.md`.
Why: *If the template works for SAST and DAST output alike, it is reusable.*
> "Now the same Prompt A, with ZAP as the tool name and four ZAP alerts as input. Nothing else changed. The template works on DAST output as well as SAST output, so it is reusable."

**4. [REC + ANIM] Checkpoints: 6 cách chạy** (~50 s)
Hình: `scripts/ai_triage/comparison_6_runs.md`; animation bảng 6 cột.
> "Checkpoints: Each run is scored against the reference. Claude agreed on eleven of eleven, the five other setups on ten. Zero opposite conclusions and zero invented files or CVEs. Every disagreement was 'need more info' caused by missing code. One run each, so this describes these runs, not a ranking."

---

### 1.6 `ai_06_failure_modes`: When AI misleads (2:30)

**Mục tiêu:** Nhận ra 2 kiểu AI dẫn sai và cách phòng.
**Tóm tắt cho slide:** Confident wording and wrong OWASP/CWE codes; and answers that are only as good as the input (a login race and #38 missed because the code was not given).

**1. [ANIM] Lời chắc chắn, mã sai** (~50 s)
Hình: Bảng "AI says / Reality / Guard" (slide "When AI misleads (1)").
> "First: Confident words. Four of six runs called the HTTP-to-localhost finding 'safe', in absolute terms. The reference says true but insignificant, in this local script only. And every run that gave OWASP and CWE codes had at least one wrong pair; on ZAP output, two of four."

**2. [REC] Kiểm mã OWASP** (~25 s)
Hình: Trình duyệt mở top10.owasp.org, tra một mã sai trong output.
Why: *A code is a fact: Look it up, never copy it from the AI.*
> "The guard: Look up every code on the OWASP site. A category code is a fact you can check in seconds."

**3. [ANIM] Chỉ tốt bằng input** (~50 s)
Hình: `server.js:35, :54, :60` sáng lên, không nằm trong input.
> "Second: AI is only as good as its input. No run saw the race on the login lockout counter, because the input skipped those lines. A person found it by reading the whole function. Prompt D missed flaw 38 for the same reason."

**4. [ANIM] Cách phòng** (~20 s)
> "Give whole functions, score AI against reviewed labels, and treat 'need more info' as 'go and look', never as 'safe'."

---

## 2. An: Semgrep (SAST)

### 2.1 `semgrep_01_concepts`: What Semgrep is (2:30)

**Mục tiêu:** Hiểu Semgrep đọc code thế nào, khi nào dùng, khi nào không, và 4 khái niệm rule, ruleset, finding, triage.
**Tóm tắt cho slide:** Semgrep reads source code without running the app and reports code that matches a rule. It cannot see business rules or missing code. On EShop the OWASP ruleset found 0 of 7 A05/A10 bugs; 3 custom rules found 5 of them (20 findings).

```mermaid
flowchart LR
  SRC["server.js, App.jsx"] -->|"parse"| T["Syntax tree"]
  RULE["Rule (YAML):<br/>pattern + message + CWE"] --> M{"Pattern matches?"}
  T --> M
  M -->|"yes"| F["Finding:<br/>rule id, file:line, code"]
  F --> TR["Triage: REAL / FP / NEED MORE INFO"]
```

**1. [ANIM] SAST đọc code đứng yên** (~30 s)
Why: *No running app is needed, so Semgrep can check every commit in seconds.*
> "Semgrep is a SAST tool: It reads source code without running the app. It turns the code into a syntax tree and reports every place that matches a rule. Because nothing runs, it can check every commit in seconds."

**2. [ANIM] Dùng được / không thấy** (~35 s)
Hình: Bảng 2 cột (slide đầu chương).
> "It is good at code patterns: SQL built from strings, dangerous sinks, hardcoded secrets, with an exact file and line. It cannot see business rules, like 'the server must compute the total', or code that is missing, like a role check nobody wrote."

**3. [ANIM] Rule, ruleset** (~30 s)
Hình: Diagram trên, ô Rule mở ra thành YAML ngắn.
> "A rule is a pattern, a message and metadata such as CWE and OWASP, written in YAML. A ruleset is a named group of rules from the registry, like p slash owasp-top-ten. Careful: A ruleset's name says nothing about its coverage."

**4. [ANIM] Finding, triage** (~30 s)
> "A finding is one match: Rule id, file and line, the matched code. Triage means labelling each finding real, false positive or need more info, and grouping findings by root cause before you count them."

**5. [ANIM] Trên EShop** (~20 s)
> "On EShop, the OWASP ruleset found none of our seven injection and error-handling bugs. Three custom rules found five of them. The next videos show how."

### 2.2 `semgrep_02_setup`: Install Semgrep with Docker (2:00)

**Mục tiêu:** Chạy được Semgrep 1.180.0 trên Windows bằng Docker.
**Tóm tắt cho slide:** Run the pinned image `semgrep/semgrep:1.180.0`, check the version, and fix the most common error (Docker Desktop not running). Fallback: pip.

**1. [ANIM] Vì sao Docker và vì sao ghim phiên bản** (~30 s)
Why: *Native Windows is not supported; a pinned version gives every member the same findings.*
> "Semgrep does not run natively on Windows, so we use the official Docker image. We pin the version, 1.180.0, so findings stay comparable between members and weeks."

**2. [REC] Kiểm phiên bản** (~30 s)
Hình: Git Bash, `docker run --rm semgrep/semgrep:1.180.0 semgrep --version` → `1.180.0`.
> "In Git Bash, at the repo root, run the image and ask for the version. The first run downloads it. The output must say 1.180.0."

**3. [REC] Lỗi hay gặp** (~30 s)
Hình: Tắt Docker Desktop, chạy lại → `failed to connect to the docker API`; bật lại, chạy lại thành công.
Why: *This is the error a beginner hits first.*
> "If you see 'failed to connect to the docker API', Docker Desktop is not running. Start it and run the same command again."

**4. [ANIM] Không có Docker** (~15 s)
> "Without Docker, install it with pip, Python 3.8 or later. Next: The first scan."

### 2.3 `semgrep_03_simple_demo`: First scan with the OWASP ruleset (3:00)

**Mục tiêu:** Quét EShop bằng `p/owasp-top-ten` và đọc được output.
**Tóm tắt cho slide:** `p/owasp-top-ten` on EShop: 75 rules on 50 files, 3 findings, all one root cause (the hardcoded JWT key). None of the 7 A05/A10 bugs was reported, although every file was parsed.

**1. [REC] Chạy lệnh** (~50 s)
Hình: Dán lệnh slide "Semgrep, step 2", dừng 3 s, chỉ vào `MSYS_NO_PATHCONV=1`, `$(pwd -W)`, `-v ...:/src -w /src`.
Why: *Git Bash rewrites paths unless told not to; the mount lets the container see the repo.*
> "Scan the backend and both frontends with the OWASP ruleset. MSYS_NO_PATHCONV and pwd minus W stop Git Bash from rewriting paths. The minus v option mounts the repo into the container, and minus w scans from there."

**2. [REC] Đọc dòng tổng** (~25 s)
Hình: Dòng `Ran 75 rules on 50 files: 3 findings`; dòng parsed ~100%.
> "The summary says how much was checked: Seventy-five rules on fifty files, three findings. Parsed lines close to one hundred percent: Every file was read."

**3. [REC] Đọc từng finding** (~40 s)
Hình: 3 khối `hardcoded-jwt-secret`: `server.js:51`, `:105`, `test_profile.js:4`; mở `server.js` tại dòng 51.
Why: *Open the line before you believe the finding.*
> "Each block is one finding: Rule id, file and line, matched code. Open the line before you believe it. All three are the same rule, hardcoded JWT secret, so this is one root cause: The JWT key is in the source code."

**4. [ANIM] Thứ không có trong output** (~35 s)
Hình: Danh sách 7 lỗi A05/A10 với dấu ✗.
> "What is missing matters most. None of the seven injection and error-handling bugs in our scope was reported, although every file was parsed. Zero findings never means zero bugs. Next: Writing our own rules."

### 2.4 `semgrep_04_complex_demo`: Custom rules, 0 → 20 findings (4:00)

**Mục tiêu:** Viết và chạy custom rule cho đúng sink mà ruleset công khai bỏ sót; xác nhận bằng PoC.
**Tóm tắt cho slide:** Three custom rules (`scripts/semgrep_eshop_rules.yaml`) find the SQL injection, all 4 XSS sinks and 15 SQL error leaks: 20 findings, 0 parse errors. `scripts/poc_injection.py` confirms the injection on the running app.

```mermaid
flowchart LR
  H["Read the code by hand:<br/>server.js:144"] --> W["Write a rule for that sink"]
  W --> R["Run the rule on the whole codebase"]
  R --> F["Every place with the same pattern"]
  F --> P["PoC on the running app"]
```

**1. [REC] Phát hiện thủ công** (~40 s)
Hình: Mở `eshop-sut/backend/server.js:144`, câu SQL template string có `${req.query.search}`.
Why: *A rule starts from one real bug you understand.*
> "Start from a bug you understand. At server line 144, the search text goes straight into a SQL template string. The public ruleset missed it, so we write a rule for this exact sink, and then it finds every similar place."

**2. [REC] Đọc rule SQLi** (~45 s)
Hình: Mở `scripts/semgrep_eshop_rules.yaml`, rule `eshop-sqli-template-string`, chỉ `pattern-regex`, `message`, `metadata`.
> "The rule has an id, a severity, a message that tells the developer the fix, and CWE and OWASP metadata. The pattern matches a template string that contains a SQL keyword and an interpolated variable."

**3. [REC] Rule XSS** (~30 s)
Hình: Rule `eshop-xss-dangerously-set-innerhtml`, chỉ `pattern-not`.
Why: *Excluding constants is what a plain grep cannot do.*
> "The XSS rule matches dangerouslySetInnerHTML with a value that is not a constant, and excludes constants with pattern-not. That is what a plain text search cannot do."

**4. [REC] Chạy custom rules** (~40 s)
Hình: Lệnh slide "Semgrep, advanced 2"; output; dừng ở các finding.
> "Run the rule file on the same folders. One SQL injection at line 144. Four raw-HTML sinks, in both frontends. And fifteen places that send the SQL error message to the client."

**5. [ANIM] Trước / sau** (~20 s)
Hình: `p/owasp-top-ten` 0 in scope → custom rules 20, 0 parse errors.
> "Before: Zero findings in our scope. After three custom rules: Twenty, with zero parse errors."

**6. [REC] Xác nhận bằng PoC** (~45 s)
Hình: EShop đang chạy; `python scripts/poc_injection.py`; dừng ở dòng PASS/FAIL của SQLi. *(An điền con số thật từ output lúc quay.)*
Why: *A static finding is a hypothesis until a request proves it.*
> "A static finding is only a hypothesis, so we prove it on the running app. The PoC script sends the injection payloads to the search endpoint and checks the result. [An: Number of rows returned, from the clip.]"

### 2.5 `semgrep_05_data_driven`: Record & Playback, `semgrep --test`, `--error` (3:00)

**Mục tiêu:** Làm 3 phần môn yêu cầu với Semgrep.
**Tóm tắt cho slide:** The rule file plus the pinned image replays the same scan for anyone; `semgrep --test` checks each rule against labelled lines (`// ruleid:` must match, `// ok:` must not); `--error` gives a non-zero exit code so CI can stop a merge.

```mermaid
flowchart LR
  T["Test file:<br/>// ruleid: line (must match)<br/>// ok: line (must not)"] --> X["semgrep --test"]
  Y["Rule file"] --> X
  X --> RES["✓ All tests passed<br/>or which line failed"]
```

**1. [ANIM] 3 phần với Semgrep** (~30 s)
Hình: Bảng (slide "Semgrep: Record & Playback...").
> "Three parts the course asks for. Record and playback: The rule file plus the pinned image version, so anyone re-runs the same scan. Data-driven: Rule tests on labelled lines. Checkpoints: An exit code that stops a merge."

**2. [REC] Đọc file test** (~40 s)
Hình: Mở `scripts/tests/eshop_rules.test.js`: dòng `// ruleid:` và `// ok:`.
Why: *Each labelled line is one data row: Add a case by adding a line.*
> "Each test is a labelled line. Under 'ruleid', the unsafe query: The rule must match. Under 'ok', the safe query with a placeholder: The rule must not match. To add a case, add a line."

**3. [REC] Chạy `semgrep --test`** (~40 s)
Hình: Hai lệnh, mỗi lệnh một file → `2/2: ✓ All tests passed`, `1/1: ✓ All tests passed`.
> "Run one test file per command. Two of two passed for the SQL rule, one of one for the XSS rule. Run one file at a time: With a folder as target, semgrep test crashes with an index error, in 1.180.0 and 1.182.1."

**4. [REC] Checkpoint `--error`** (~40 s)
Hình: Lệnh quét custom rules thêm `--error`, sau đó `echo $?` → khác 0.
Why: *CI reads the exit code; a non-zero code blocks the merge.*
> "Add minus minus error to the scan. When it finds something, the exit code is not zero. A CI pipeline reads that code and blocks the merge."

**5. [ANIM] PoC cũng data-driven** (~15 s)
> "The PoC script works the same way: Every case is one row of its CASES table, with a pass or fail check."

### 2.6 `semgrep_06_failure_modes`: When Semgrep misleads (2:30)

**Mục tiêu:** Nhận ra 2 kiểu Semgrep dẫn sai và cách phòng.
**Tóm tắt cho slide:** A ruleset's name is not its coverage (`p/owasp-top-ten` 0 of 7; only `p/expressjs` found the SQLi). Counts, locations and context mislead: 13 findings, 3 root causes, a wrong line range and 2 false positives.

**1. [ANIM] Tên ruleset không phải độ phủ** (~45 s)
Hình: Bảng "Semgrep says / Reality / Guard" (1).
> "First trap: A ruleset's name is not its coverage. The OWASP Top Ten ruleset found none of our seven bugs, and every file was parsed. Only p slash expressjs found the SQL injection, and none of thirteen rulesets reported the four raw-HTML sinks."

**2. [ANIM] Số lượng, vị trí, ngữ cảnh** (~50 s)
Hình: 13 → 9 real → 3 root causes; dòng `server.js:5–66` vs dòng 9.
> "Second trap: Count, location and context. Thirteen findings, nine real, but only three root causes; seven are the same JWT key. One rule reported the key as lines 5 to 66; the key is on line 9."

**3. [REC] False positive** (~30 s)
Hình: Mở `server.js:7` và `server.js:103`.
Why: *Check the attack's precondition: CSRF needs a cookie, a timing attack needs a secret.*
> "And two false positives. Missing CSRF middleware: The token travels in a header, not a cookie. A timing attack: The code compares with null, not with a secret."

**4. [ANIM] Cách phòng** (~20 s)
> "The guard: Run several rulesets, write rules for your framework's sinks, group by root cause, open every location, and check each attack's precondition."

---

## 3. Hương: OWASP ZAP (DAST)

### 3.1 `zap_01_concepts`: What ZAP is and the ideas you need first (3:00)

**Mục tiêu:** Hiểu ZAP đứng ở đâu, spider, passive và active scan, alert, Automation Framework; hiểu A01 là gì và vì sao scanner khó thấy.
**Tóm tắt cho slide:** ZAP is a proxy between a client and the running app: It finds URLs, inspects responses and replays requests. Four ideas: Spider, passive vs active scan, alert, Automation Framework plan. Access-control bugs need a second identity and an expected answer.

```mermaid
flowchart LR
  B["Browser or script"] -->|"request"| Z["ZAP proxy<br/>records every request"]
  Z -->|"forward"| E["EShop<br/>:5173 web, :3000 API"]
  E -->|"response"| Z
  Z -->|"response"| B
  Z --> AL["Alerts: risk, CWE, URL, evidence"]
```

**1. [ANIM] DAST và vị trí của ZAP** (~35 s)
Why: *ZAP sees only real traffic, so it needs the app running.*
> "OWASP ZAP is a DAST tool. It sits between a client and the running app as a proxy. It finds URLs, inspects every response, and can replay or change requests. It never reads source code, so the app must be running."

**2. [ANIM] Dùng được / không thấy** (~30 s)
Hình: Bảng 2 cột (slide đầu chương).
> "It is good at real responses: Headers, cookies, CORS, error pages. And at replaying a request with a different identity. It cannot see routes it never reaches, and it cannot judge authorization unless you give it a second identity and the answer you expect."

**3. [ANIM] Ý 1: Spider** (~25 s)
Hình: Spider đi theo link; trang React tạo link bằng JavaScript → AJAX spider.
Why: *ZAP can only test URLs it knows.*
> "One: The spider discovers URLs by following links. ZAP can only test URLs it knows. EShop's web shop is a React app that builds links in JavaScript, so it also needs the AJAX spider."

**4. [ANIM] Ý 2: Passive và active** (~25 s)
> "Two: A passive scan only inspects responses, so it is safe anywhere. An active scan sends attack payloads, so use it only on an app you own."

**5. [ANIM] Ý 3: Alert** (~20 s)
> "Three: An alert has a rule id, a risk level, a CWE, the affected URLs and the evidence. Always open the evidence: It is how you tell a real alert from a false one."

**6. [ANIM] Ý 4: Automation Framework** (~20 s)
> "Four: An Automation Framework plan is a YAML file of jobs, such as requests, scripts and reports, that ZAP runs without a window. It is the repeatable form of a manual test."

**7. [ANIM] A01 Broken Access Control** (~35 s)
Hình: 3 ô: BFLA (user gọi route admin), BOLA (đọc đơn của người khác), BOPLA (tự đặt `role`); mỗi ô một ví dụ EShop.
Why: *The response looks normal; only "who is asking" makes it wrong.*
> "Our area is A01, Broken Access Control. A normal user calls an admin function, reads someone else's order, or sets their own role to admin. The response looks perfectly normal; it is wrong only because of who is asking. That is why a scanner needs to be told who may do what."

**8. [ANIM] Trên EShop** (~10 s)
> "On EShop, the baseline scan found none of the five access-control bugs. A plan with checkpoints found all five. Next: Installing ZAP."

### 3.2 `zap_02_setup`: Install ZAP (2:30)

**Mục tiêu:** Có ZAP 2.17.0 bằng Docker và ZAP Desktop, nối được tới EShop đang chạy.
**Tóm tắt cho slide:** Pull `ghcr.io/zaproxy/zaproxy:stable`, check version 2.17.0, use `--network host` (or `host.docker.internal`) to reach EShop, mount a folder for reports, and open ZAP Desktop with Manual Explore.

```mermaid
flowchart LR
  subgraph PC["Your machine"]
    E["EShop on localhost:3000 / :5173"]
    subgraph C["ZAP container"]
      Z["zap-baseline.py"]
    end
    W["Current folder<br/>(reports)"]
  end
  Z -->|"--network host"| E
  Z -->|"-v $PWD:/zap/wrk"| W
```

**1. [ANIM] Vì sao Docker** (~20 s)
Why: *One image already contains every add-on used later, in the same version for everyone.*
> "We use the official Docker image. It already contains every add-on we need later: Automation Framework, Requester, Fuzzer and JavaScript scripting. Everyone gets the same version."

**2. [REC] Tải image** (~25 s, cắt đoạn chờ)
Hình: `docker pull ghcr.io/zaproxy/zaproxy:stable`.
> "Pull the stable image. It is about one and a half gigabytes, so the first download takes a while."

**3. [REC] Kiểm phiên bản** (~20 s)
Hình: `docker run --rm ghcr.io/zaproxy/zaproxy:stable zap.sh -cmd -version` → `2.17.0`.
> "Check the version. The output must say 2.17.0, the version used in every result you will see."

**4. [REC] EShop đang chạy** (~25 s)
Hình: `curl -s localhost:3000/api/products | head -c 200`; trình duyệt mở `localhost:5173`.
Why: *DAST attacks a running app: No app, no test.*
> "ZAP tests a running app, so start EShop first. The API answers on port 3000, the web shop on port 5173."

**5. [ANIM] Container nhìn thấy EShop thế nào** (~30 s)
Hình: Diagram trên.
Why: *Inside a container, localhost is the container itself, not your machine.*
> "Inside a container, localhost means the container itself. Minus minus network host lets ZAP reach EShop on your machine. On Docker Desktop for Windows or macOS, use host dot docker dot internal instead. Minus v mounts the current folder so reports land on your disk."

**6. [REC] ZAP Desktop + Manual Explore** (~40 s)
Hình: Mở ZAP Desktop (Java 17+) → Quick Start → Manual Explore → URL `http://localhost:5173` → đăng nhập `test@eshop.com`, mở vài trang → tab **History** đầy request.
Why: *Seeing every request is how you learn which requests to test later.*
> "For the live demo we also use the desktop app, which needs Java 17. Choose Quick Start, Manual Explore, and open EShop. Log in and click around. Every request appears in the History tab. These are the requests we will replay later."

### 3.3 `zap_03_simple_demo`: Baseline scan and reading the report (3:30)

**Mục tiêu:** Chạy baseline scan cho web và API, đọc báo cáo, tách true positive với false positive, và thấy baseline bỏ sót gì.
**Tóm tắt cho slide:** Baseline = spider + passive scan, no login, about one minute. Web: 45 URLs, 9 WARN; API: 6 URLs, 6 WARN; 0 FAIL. True positives checked with `curl -I`; 3 of 16 are false positives; all 5 access-control bugs missed.

```mermaid
flowchart LR
  S["Spider (+ AJAX spider -j)"] --> U["URLs found"]
  U --> P["Passive scan<br/>(reads responses only)"]
  P --> R["Report: HTML / JSON / MD"]
  X["Login, other users,<br/>POST/PUT requests"] -.->|"not in a baseline"| P
```

**1. [ANIM] Baseline là gì** (~25 s)
Why: *A baseline is safe and fast, so it is the first look at any app.*
> "A baseline scan is a spider plus a passive scan. It sends no attacks and does not log in, and it takes about a minute. That makes it the safe first look at any app."

**2. [REC] Baseline web** (~45 s, cắt đoạn chờ)
Hình: Lệnh baseline web (slide "ZAP, step 2"), dừng 3 s, chỉ `-j`, `-I`, `-r -J -w`.
> "Scan the web shop. Minus j adds the AJAX spider for the React app. Minus capital I returns exit code zero when there are only warnings. Minus r, J and w write HTML, JSON and Markdown reports."

**3. [REC] Baseline API** (~30 s, cắt đoạn chờ)
Hình: Lệnh baseline API với `-t http://localhost:3000/api/products`.
Why: *The backend has no page at `/`, so the target must be a real API route.*
> "Then the API. The backend has no page at the root, so we point ZAP at a real route, api slash products."

**4. [REC] Đọc báo cáo** (~45 s)
Hình: Mở `zap_baseline_web.html`: phần Summary, một alert Medium (CSP), mở phần Evidence.
> "Open the HTML report. The web shop: Forty-five URLs, nine warnings, zero failures, fifty-eight passed checks. The API: Six URLs, six warnings. Highest risk is Medium: No content security policy, no anti-clickjacking header, CORS open to everyone. Each alert shows its evidence."

**5. [REC] Xác nhận true positive** (~30 s)
Hình: `curl -I http://localhost:3000/api/products` → `Access-Control-Allow-Origin: *`, `X-Powered-By: Express`.
Why: *Check the evidence yourself before you report it.*
> "Check the evidence yourself. One request with curl minus capital I shows the headers: CORS allows any origin, and X-Powered-By reveals Express. These alerts are real."

**6. [REC] False positive** (~30 s)
Hình: Alert có `?token=` trong WebSocket hot-reload của Vite; alert "suspicious comments" trỏ vào `node_modules`.
> "Three of sixteen alerts are false positives. A token in the URL is Vite's development hot-reload socket, not EShop's login. Suspicious comments and timestamps are inside third-party libraries."

**7. [ANIM] Thứ baseline bỏ sót** (~25 s)
Hình: Danh sách URL spider tìm được trên API: `/`, `/api`, `/api/products`; 5 lỗi A01 với dấu ✗.
> "And the important part: All five access-control bugs were missed. The API spider reached only three URLs. A baseline never logs in and never asks 'is this user allowed?'. The next video teaches ZAP to ask that."

### 3.4 `zap_04_complex_demo`: Checkpoints, a custom rule, before and after the fix (4:30)

**Mục tiêu:** Phát hiện lỗi A01 bằng tay, biến thành plan Automation Framework có checkpoint, chạy trước và sau bản sửa.
**Tóm tắt cho slide:** Replay a request with a normal user's token by hand (200 instead of 403), then turn it into an Automation Framework plan where each request states the secure answer. `run_a01.sh` finds all 5 bugs; after `fix_a01.patch` every checkpoint passes.

```mermaid
flowchart LR
  Q["Request + identity<br/>(user token, no token)"] --> Z["ZAP sends it"]
  Z --> A["Actual code<br/>e.g. 200"]
  X["Expected secure code<br/>e.g. 403"] --> C{"Equal?"}
  A --> C
  C -->|"no"| F["Finding:<br/>Expected 403 Received 200"]
  C -->|"yes"| OK["Pass"]
```

**1. [REC] Phát hiện bằng tay trong ZAP Desktop** (~50 s)
Hình: History → request `GET /api/admin/users` của admin → Open in Requester → đổi header sang token của `test` → Send → `200` + danh sách user.
Why: *Changing only the identity isolates the access-control check.*
> "First by hand. In History, take an admin request, the user list, and open it in the Requester. Change only one thing: The token, now a normal user's. Send. The server answers 200 with every user. A normal user must get 403."

**2. [ANIM] Ý tưởng checkpoint** (~30 s)
Hình: Diagram trên.
Why: *ZAP cannot know your rules, so each request carries the answer a secure server must give.*
> "ZAP does not know who may do what, so we tell it. Each request carries the answer a secure server must give. If the actual code differs, that difference is the finding. This is called a checkpoint."

**3. [REC] Đọc plan** (~40 s)
Hình: Mở `scripts/zap/a01_access_control.yaml`, request STT1: `url`, `headers`, `responseCode: 403`.
> "Here is the plan. Request one: The admin user list, with the normal user's token, expected code 403. The plan has seven requests like this, one or more for each bug."

**4. [REC] Chạy `run_a01.sh`** (~45 s)
Hình: Backend đang chạy; `scripts/zap/run_a01.sh eshop-sut /tmp/zap_rec` (thư mục tạm để không ghi đè `scripts/zap/out/`); dừng ở "Orders placed from ...".
Why: *Reseeding gives the same order ids every run, so results are repeatable.*
> "One command runs it all. The script reseeds the database, logs in as admin and as the test user, places the test orders, runs ZAP, and reseeds again. Reseeding means the same ids every run, so the results are repeatable."

**5. [REC] Đọc kết quả** (~45 s)
Hình: Khối `Automation plan warnings:`, các dòng `Expected : 403 Received : 200`, `Expected : 401 Received : 200`, `Expected : 400 Received : 200`, dòng `role = admin`.
> "Read the warnings. Admin lists with a user token: Expected 403, received 200. Creating a product with no token: Expected 401, received 200. Setting your own role: Expected 400, received 200, and afterwards the test user's role really is admin."

**6. [REC] Custom passive rule** (~40 s)
Hình: Mở `scripts/zap/password_in_response.js`; mở `zap_a01_report.html`, alert **High** "Password field exposed..." trên `GET /api/users/me`.
Why: *A status code cannot show a leaked field; a passive rule reads the body.*
> "Status codes cannot show a leaked field, so we added a passive rule in JavaScript. It raises a High alert when a JSON response contains a password key. It fires on the profile endpoint: EShop returns the password column."

**7. [REC] Sau bản sửa** (~50 s)
Hình: `git apply scripts/zap/fix_a01.patch` trong `eshop-sut`, khởi động lại backend, chạy lại `run_a01.sh` → `Automation plan succeeded!`, `0 checkpoint mismatches`, `role = user`; `git apply -R` để trả lại.
Why: *The same plan proves the fix, then stays as a regression test.*
> "Now apply the fix and restart the backend. Run the same plan: Automation plan succeeded, zero mismatches, and the role stays user. The same plan proves the fix and stays as a regression test. Finally, revert the patch so EShop is vulnerable again for the next demo."

**8. [ANIM] Bảng trước / sau** (~20 s)
Hình: Bảng slide "ZAP, advanced 2".
> "Before the fix: Five bugs. After: Every checkpoint passes. Next: Feeding the plan from a CSV file."

### 3.5 `zap_05_data_driven`: Record & Playback, CSV, checkpoints (3:00)

**Mục tiêu:** Làm 3 phần môn yêu cầu với ZAP; thêm ca kiểm thử bằng một dòng CSV.
**Tóm tắt cho slide:** The `requestor` job replays 7 recorded requests; a second job is generated from `a01_bola_orders.csv`, one `GET /api/orders/{id}` per row with the expected code; before the fix `10 rows, 4 checkpoint mismatches`, after `0`. The Fuzzer shows the same pattern but cannot check expected codes.

```mermaid
flowchart LR
  CSV["a01_bola_orders.csv<br/>order_id, placed_by, expected_code"] --> G["run_a01.sh<br/>one request per row"]
  T["Request template<br/>GET /api/orders/{id}<br/>user token"] --> G
  G --> Z["ZAP requestor job"]
  Z --> S["Summary:<br/>10 rows, N mismatches"]
```

**1. [ANIM] 3 phần với ZAP** (~25 s)
Hình: Bảng slide "ZAP: Record & Playback, Data-driven, Checkpoints".
> "Three parts the course asks for. Record and playback: The requestor job replays seven recorded requests. Data-driven: A second job is built from a CSV. Checkpoints: An expected status code on every request."

**2. [REC] Đọc CSV** (~40 s)
Hình: Mở `scripts/zap/a01_bola_orders.csv`, chỉ từng nhóm dòng.
Why: *The test user's own orders must return 200: That proves the token works, so a 404 elsewhere means "refused", not "broken".*
> "Each row is one order id, who placed it, and the expected code for the test user. Admin's orders must look like they do not exist: 404. The test user's own orders must return 200; that proves the token works. Ids seven to ten were never created."

**3. [REC] Từ CSV thành request** (~30 s)
Hình: `run_a01.sh`, đoạn Python thay `# @BOLA_ROWS@` bằng một request mỗi dòng.
> "The script turns every row into one request from the same template. The plan itself never changes."

**4. [REC] Kết quả trước và sau** (~35 s)
Hình: Output trước: các dòng `orders/1, 3, 4, 6 ... Expected : 404 Received : 200`, dòng `--- data-driven BOLA: 10 rows, 4 checkpoint mismatches`; ảnh output sau: `10 rows, 0 checkpoint mismatches`.
> "Before the fix: Ten rows, four mismatches. The test user can read all four of admin's orders. After the fix: Ten rows, zero mismatches."

**5. [REC] Thêm một ca** (~25 s)
Hình: Thêm dòng `11,none,404` vào CSV, chạy lại, dòng tổng thành `11 rows`. Sau đó xóa dòng.
Why: *Adding a test case should cost one line, not new code.*
> "To add a case, add a line. Order eleven, never created, expected 404. Run again: Eleven rows. No change to the plan."

**6. [REC] Fuzzer (tùy chọn)** (~25 s)
Hình: ZAP Desktop, Fuzzer trên `GET /api/orders/{id}`, payload 1–10; cột Code 200/404.
> "The Fuzzer in the desktop app shows the same 200 and 404 pattern. But it has no expected-code checkpoint and does not run headless, so we use the plan for testing and the Fuzzer only for exploring."

### 3.6 `zap_06_failure_modes`: When ZAP misleads (2:30)

**Mục tiêu:** Nhận ra 2 kiểu ZAP dẫn sai và cách phòng.
**Tóm tắt cho slide:** A clean baseline is not a secure app (0 access-control alerts, 5 exploitable bugs). A checkpoint plan can test nothing: ZAP did not expand `${USER_TOKEN}` in headers, so every request got 403 and "passed". Guard with positive controls.

**1. [ANIM + REC] Baseline sạch** (~45 s)
Hình: Chia đôi màn hình: báo cáo baseline (0 alert phân quyền) | output `run_a01.sh` (5 lỗi).
Why: *"No alerts" only means "nothing the scan could see".*
> "First trap: A clean baseline. Zero access-control alerts, yet all five bugs were exploitable. The spider never reached the admin, order or profile routes, and a passive scan cannot compare what different users may do. No alerts never means secure."

**2. [ANIM] Plan không test gì** (~45 s)
Hình: Header gửi đi là chữ `Bearer ${USER_TOKEN}` nguyên văn → mọi request 403 → "pass" màu xanh giả.
> "Second trap: A plan that tests nothing. In our first run every authenticated request got 403, so the admin check seemed to pass. But ZAP does not expand variables inside headers. It sent the literal text dollar USER_TOKEN, so the server refused every request for the wrong reason."

**3. [REC] Cách phòng** (~35 s)
Hình: `run_a01.sh` dòng comment "ZAP does not expand ${VAR} inside request headers..."; trong plan, positive control `GET /api/users/me` → 200.
Why: *A positive control must pass in the same run; if it fails, the whole run is invalid.*
> "The guard: The script fills real values into a temporary copy of the plan. And a positive control, the user's own profile, must return 200 in the same run. If the positive control fails, no other result can be trusted."

**4. [ANIM] Giới hạn còn lại** (~25 s)
> "Two more limits. Checkpoints compare status codes only: A 403 that still performs the write would pass, so we also read the role back. And the password rule matches only the key 'password'."

---

## 4. Theo dõi

| Video | Người quay | Clip `[REC]` cần quay | Hạn gửi clip | Lời đọc duyệt bởi | Trạng thái |
| --- | --- | --- | --- | --- | --- |
| `theory_01` | Ngọc | 0 (toàn animation) | | Ngọc | Chưa |
| `semgrep_01` | An | 0 | | An | Chưa |
| `semgrep_02` | An | s2, s3 | ⏳ | An | Chưa |
| `semgrep_03` | An | s1–s3 | ⏳ | An | Chưa |
| `semgrep_04` | An | s1–s4, s6 | ⏳ | An | Chưa |
| `semgrep_05` | An | s2–s4 | ⏳ | An | Chưa |
| `semgrep_06` | An | s3 | ⏳ | An | Chưa |
| `zap_01` | Hương | 0 | | Hương | Chưa |
| `zap_02` | Hương | s2–s4, s6 | ⏳ | Hương | Chưa |
| `zap_03` | Hương | s2–s6 | ⏳ | Hương | Chưa |
| `zap_04` | Hương | s1, s3–s7 | ⏳ | Hương | Chưa |
| `zap_05` | Hương | s2–s6 | ⏳ | Hương | Chưa |
| `zap_06` | Hương | s1, s3 | ⏳ | Hương | Chưa |
| `ai_01` | Ngọc | 0 | | Ngọc | Chưa |
| `ai_02` | Ngọc | s1–s3 | ⏳ | Ngọc | Chưa |
| `ai_03` | Ngọc | s1–s4 | ⏳ | Ngọc | Chưa |
| `ai_04` | Ngọc | s2–s4, s6 | ⏳ | Ngọc | Chưa |
| `ai_05` | Ngọc | s2–s4 | ⏳ | Ngọc | Chưa |
| `ai_06` | Ngọc | s2 | ⏳ | Ngọc | Chưa |

## 5. Còn mở ⏳

1. **Hạn gửi clip:** Roadmap ghi T6 13/11, nhưng kịch bản này mới có ngày 13/11. Cần nhóm chốt hạn mới (đề xuất: Sáng T7 14/11, để Hương dựng kịp CN 15/11).
2. **Slide video (Ngọc):** Mục 7 của mỗi chương đang là 1 video + bảng timestamp. Với 6 video riêng, bảng đổi thành 6 dòng `video | link | tóm tắt` (dùng dòng "Tóm tắt cho slide" ở trên).
3. **Prompt template:** Slide ghi 4 prompt A–D, nhưng `scripts/ai_prompt_template.md` đã có thêm Prompt E (review log A09, 6/11). Ngọc quyết định có nhắc Prompt E trong `ai_01` không.
4. **Con số khi quay lại:** Mọi con số trong lời đọc lấy từ slide (lần chạy 16/10–6/11). Nếu lần quay mới ra số khác, ghi số thật vào clip mô tả để sửa lời đọc trước khi sinh giọng.
5. **Bản Moodle `Demo_Screencast.mp4` (5–8 phút, ≤ 100 MB):** Ghép từ các video `03_simple_demo` và `04_complex_demo` sau khi dựng xong; không cần kịch bản riêng.

## 6. Khai báo (AI Usage Declaration + `demo/Demo_Videos.md`)

- Clip demo: Quay màn hình thật trên EShop local, mỗi người quay video của tool mình.
- Thuyết minh: Giọng TTS Edge `en-US-AndrewNeural`; lời thuyết minh do Claude soạn từ chương slide và clip, người phụ trách từng video duyệt.
- Animation: Code Remotion do Claude Code viết (dựa trên fit-video-template của Cuong IT), Hương điều khiển và duyệt.
