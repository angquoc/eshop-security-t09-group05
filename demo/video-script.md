# Kịch bản video demo bản cuối: Group05 T09 Security Testing (SAST / DAST)

**Điều phối video:** Hồ Thùy Hương (23120046).  
**Bản nháp:** 13/11/2026, **bản tham khảo**: Hương review, sau đó An và Ngọc góp ý và chỉnh phần của mình (xem lưu ý bên dưới).
**Căn cứ:** `admin/Yeu_cau_mon_hoc.md` (mục 1, 2, quyết định 29/10, họp 3/11 và quyết định 13/11 về deck), `admin/Roadmap_W06-W12.md` (phụ lục C), deck bản cuối 46 slide `slides/deck/content.js` (nhánh `ngoc/chapter-tools`, 13/11; thay cho `slides/chapters/` đã bỏ). Tên slide trong file này là tiêu đề slide bản EN của deck đó.
**Thay cho:** `demo/recording-script-round2.md` (kịch bản 1 video 7:23 của Lần 2, giữ lại làm bản ghi).

> **Ngôn ngữ:** Lời đọc và chữ "Why" trong mục 1–3 đang viết **tiếng Việt** để cả nhóm đọc và duyệt nội dung trước. Video phải thuyết minh tiếng Anh, nên sau khi duyệt xong sẽ dịch lời đọc sang tiếng Anh để sinh giọng TTS (mục 5.6). Bản nháp tiếng Anh đầu tiên nằm ở commit `8f4dbb5`.
> Thuật ngữ của tool (spider, passive scan, checkpoint, ruleset, finding, triage...) giữ nguyên tiếng Anh, vì người xem sẽ gặp đúng các chữ này trên màn hình tool.

> **Lưu ý cho các thành viên**
> 1. **Đây là bản tham khảo.** Phần nào chưa hợp với tool hoặc cách làm của bạn thì cứ góp ý hoặc sửa phần của mình (báo Hương để cập nhật bảng mục 4). Lời đọc phần nào do người phụ trách phần đó duyệt.
> 2. **Đủ video, đúng nội dung, đúng số thứ tự.** Mỗi tool đủ 7 video `00`–`06`, mỗi video đúng loại nội dung ở bảng mục 0.3, tên file đúng `<tool>_<nn>_<type>`, clip thô đúng `<video>_s<cảnh>`. Nếu gộp, tách hay bỏ cảnh thì vẫn giữ số thứ tự video và ghi lại thay đổi, để lúc rà soát dò được video nào ứng với phần nào.
> 3. **Giải thích thân thiện với người mới.** Trước phần demo của mỗi tool phải nói được mục đích dùng tool, lý do chọn tool và tool giúp tìm ra lỗi nào (video `00_why`). Khi demo, đừng chỉ chạy lệnh hay thao tác mà không nói gì: Nói ngắn đang làm gì, vì sao, kết quả nghĩa là gì. **Không cần giải thích cứng nhắc mọi bước:** Dòng "Why" chỉ là gợi ý; bước nào hiển nhiên thì bỏ qua, bước nào người xem dễ vướng thì nói kỹ hơn. Bạn tự chọn, miễn người xem hiểu được vấn đề.
> 4. **Thời lượng chỉ là ước lượng.** Không cần bấm giờ cứng, chỉ cần làm đủ các phần cần thiết và người xem dễ hiểu.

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
| Nhiều video bao gồm: Setup, khái niệm, demo đơn giản, demo phức tạp, tool không xử lý được, data-driven | Yêu cầu bổ sung 24/10 (mục 2.2) | Mỗi tool 6 video riêng, đúng 6 loại, số thứ tự `01`–`06` theo mục của chương slide, cộng video mở đầu `00_why` |
| Người mới tự làm theo được | Yêu cầu GV (mục 1), quyết định 29/10 | Tốc độ thường; lệnh chép từ speaker notes của slide và User_Guide; mỗi bước có "Why"; diagram cho khái niệm |
| Có cài đặt, demo riêng từng phần, dùng làm dự phòng | Họp 3/11 | Video `02_setup` cho mỗi tool; mỗi video xem độc lập được |
| Phần lý thuyết dự phòng cho nhóm T09 kia | Quyết định 29/10 | `theory_01_security_testing_basics` + video `01_concepts` của từng tool |
| Slide tóm tắt từng video | Yêu cầu bổ sung (mục 2.3) | Mỗi video có dòng "Tóm tắt (mô tả YouTube)": Dùng cho mô tả YouTube, `demo/demo-videos.md` và slide video chung cuối deck (Ngọc chốt 13/11: Một slide video chung, không có slide video trong từng chương) |
| Failure Modes (thiếu bị trừ tự động) | Seminar_Guide, đề T09, Ngọc chốt 13/11 (≥ 3 mỗi tool) | Video `06_failure_modes` cho mỗi tool, 3 trường hợp có bằng chứng EShop, khớp slide "When ... results can mislead" |
| Rule of pairing: 1 tool truyền thống + 1 AI | Đề T09 | Chuỗi Semgrep/ZAP rồi AI đọc output của chính hai tool đó |
| Live demo trên lớp, video làm dự phòng | Họp 3/11, `slides/Kich_ban_thuyet_trinh.md` | Mục 0.6 + ô "Live demo trên lớp" ở đầu phần của mỗi người |
| Nền trắng chữ đen, thuyết minh rõ, tiếng Anh | Yêu cầu chung | Mục 0.5; lời đọc dịch sang tiếng Anh sau khi duyệt, sinh giọng TTS |
| Sửa câu sai của video cũ | Roadmap phụ lục C | #42 ghi "xác nhận bằng cách đọc code" (`ai_04`) |
| Trước mỗi phần demo: Mục đích dùng tool, lý do chọn tool, tool tìm ra lỗi nào | Hương yêu cầu 13/11 | Video `00_why` cho mỗi tool + câu nói ngắn "Trên lớp" ở cuối video đó |

### 0.3 Quy định cho tên video và playlist

- **Tên file:** `<tool>_<nn>_<type>.mp4`, `nn` theo thứ tự xem. Ví dụ `zap_03_simple_demo.mp4`. Video `00_why` mở đầu mỗi tool: Mục đích dùng tool, vì sao chọn, tìm ra lỗi nào; `01`–`06` là 6 loại video bắt buộc.
- **Tiêu đề YouTube:** `Group05 T09 <Tool> <n>/6: <Type>, <nội dung>`. Ví dụ `Group05 T09 ZAP 3/6: Simple demo, baseline scan on EShop`. Video `00`: `Group05 T09 <Tool> intro: Why <Tool>`.
- **Playlist** `Group05 T09 Security Testing (SAST / DAST)`, theo thứ tự: `theory_01` → Semgrep 0–6 → ZAP 0–6 → AI 0–6 (cùng thứ tự chương trong deck).
- **Clip thô** (gửi Hương): `<tên video>_s<số cảnh>.mp4`, ví dụ `zap_03_simple_demo_s2.mp4`; chỉ cảnh `[REC]` mới cần quay.

| Video | Người quay | Bám slide (deck 13/11) | Thời lượng ước |
| --- | --- | --- | --- |
| `theory_01_security_testing_basics` | Ngọc (gần như toàn animation) | Phần 1 "Background" (5 slide) | 4:30 |
| `semgrep_00_why` | An | "Fast on code patterns, blind to business rules" + đề xuất S1 | 1:30 |
| `semgrep_01_concepts` | An | "Fast on code patterns..." + "A05: Find input glued into SQL or HTML", "A10: Find errors that leak or get ignored" | 3:30 |
| `semgrep_02_setup` | An | "Three steps: Install, scan, read" | 2:00 |
| `semgrep_03_simple_demo` | An | "The OWASP ruleset flagged only a hardcoded key" | 3:00 |
| `semgrep_04_complex_demo` | An | "Our own rules catch what the ruleset missed", "PoC: Real input confirms the leads" | 4:00 |
| `semgrep_05_data_driven` | An | "Record & Playback, Data-driven, Checkpoints" (cột Semgrep) | 3:00 |
| `semgrep_06_failure_modes` | An | "When Semgrep results can mislead" | 2:30 |
| `zap_00_why` | Hương | "Sees real responses, not who may do what" + đề xuất S1 | 1:30 |
| `zap_01_concepts` | Hương | "Sees real responses..." + "A01: Ask of every route: Who may call it?" | 3:40 |
| `zap_02_setup` | Hương | "Three steps: Install, baseline, read" | 2:30 |
| `zap_03_simple_demo` | Hương | "Baseline: Header warnings, no access bugs" | 3:30 |
| `zap_04_complex_demo` | Hương | "Checkpoint: Write down the safe answer", "PoC: Before the fix, ZAP shows all 5 bugs", "After the fix: Same command, no mismatch" | 4:30 |
| `zap_05_data_driven` | Hương | "Record & Playback, Data-driven, Checkpoints" (cột OWASP ZAP) | 3:00 |
| `zap_06_failure_modes` | Hương | "When ZAP results can mislead" | 3:00 |
| `ai_00_why` | Ngọc | "Fast at triage, proves nothing by itself" + đề xuất S1, "Six runs" | 1:30 |
| `ai_01_concepts` | Ngọc | "Fast at triage..." + "A06: Put the requirement next to the code", "A09: Find the log calls in the server", "SSRF: Find every place the server calls a URL" | 3:30 |
| `ai_02_setup` | Ngọc | "Three steps: Scan, build input, prompt" | 3:00 |
| `ai_03_simple_demo` | Ngọc | "Prompt A: 11/11 labels match ours" | 3:00 |
| `ai_04_complex_demo` | Ngọc | "Prompt D finds 4 coupon bugs tools missed", "Check the AI with real requests on EShop" | 4:30 |
| `ai_05_data_driven` | Ngọc | "Record & Playback, Data-driven, Checkpoints" (cột AI), "Six runs: None reached an opposite verdict" | 3:00 |
| `ai_06_failure_modes` | Ngọc | "When AI answers can mislead" + "Which way finds which kind of bug", "Three things to remember in security testing" | 3:40 |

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
- **Bản quay lại** (thay clip Lần 2): Thao tác chậm hơn, dừng ở mỗi kết quả; chú thích từng bước (dòng "Why" của cảnh) được chèn lên màn hình khi dựng, người quay không cần gõ chú thích.
- Gửi kèm mỗi clip 1–2 dòng: Clip cho thấy gì, con số nào. **Lời đọc chỉ được nói con số mà clip cho thấy**; nếu lần quay ra số khác số trong kịch bản, ghi lại số thật để sửa lời đọc.

### 0.6 Dùng cho buổi thuyết trình (live demo)

Kịch bản này dùng cho **cả video lẫn live demo trên lớp**: Trên lớp chạy lại đúng các cảnh `[REC]` của video, còn video là **bản dự phòng** khi lệnh lỗi hoặc mất mạng. Khung giờ theo `slides/Kich_ban_thuyet_trinh.md` (Ngọc ghép): Semgrep 0:30–3:00 (An), ZAP 3:00–5:30 (Hương), AI 5:30–8:00 (Ngọc). Khung giờ chỉ là gợi ý: Mỗi người chạy live những cảnh cần thiết để lớp hiểu được vấn đề, gợi ý trong ô **"Live demo trên lớp"** ở đầu phần của mình.

**Thứ tự mỗi phần trên lớp:** Nói câu "Trên lớp" ở cuối video `00_why` (mục đích, vì sao chọn tool, tìm ra lỗi nào; khoảng 15 s) → chạy các cảnh live → 1 câu kết quả.

**Chuẩn bị trước buổi (cả nhóm):**
- EShop chạy sẵn (API `:3000`, web `:5173`), database vừa reseed (`node database.js` trong `eshop-sut/backend`).
- Docker image tải sẵn (`semgrep/semgrep:1.180.0`, `ghcr.io/zaproxy/zaproxy:stable` khoảng 1,5 GB): Tải trên mạng của lớp sẽ mất vài phút.
- Terminal mở sẵn ở thư mục gốc repo, lệnh dán sẵn trong một file ghi chú; theme sáng, font ≥ 20; tắt thông báo của máy.
- Token gán sẵn vào biến, không `echo` lên màn hình.
- Video dự phòng mở sẵn đúng cảnh trong một tab, và có bản mp4 trên máy phòng khi mất mạng.
- Chạy thử trọn phần của mình ở buổi tập dượt CN 15/11.

**Trong lúc demo:**
- Nói trước kết quả mong đợi rồi mới Enter, để lớp biết nhìn vào đâu.
- Trong lúc chờ lệnh chạy, nói dòng "Why" của cảnh đó.
- Nếu con số khác kịch bản, đọc con số thật trên màn hình.
- Lệnh lỗi mà không sửa nhanh được thì chuyển sang video dự phòng, không sửa lỗi lâu trước lớp.

---

## 1. Ngọc: Lý thuyết chung + AI

### 1.0 `theory_01_security_testing_basics`: Kiến thức nền về security testing (4:30)

**Mục tiêu:** Người xem biết security testing tìm gì, 6 nguyên lý bảo mật, SAST và DAST khác nhau ở đâu, và playlist này dẫn đi đâu.
**Tóm tắt (mô tả YouTube):** Vì sao cần security testing, 6 nguyên lý bảo mật kèm một ví dụ EShop cho mỗi nguyên lý, SAST, DAST, IAST, SCA khác nhau thế nào và AI đứng ở đâu. Bản dự phòng cho phần lý thuyết chung.

```mermaid
flowchart LR
  Code["Source code"] -->|"SAST đọc code, app không chạy"| S["Semgrep"]
  App["App đang chạy"] -->|"DAST tấn công qua HTTP"| D["OWASP ZAP"]
  Libs["Thư viện bên thứ ba"] -->|"SCA tra CVE đã biết"| C["npm audit"]
  S --> F["Findings"]
  D --> F
  F -->|"AI đọc finding + code"| AI["Claude: gán nhãn, nháp PoC, nháp fix"]
  AI -->|"mỗi nhãn chỉ là giả thuyết"| H["Người kiểm bằng request thật"]
```

**1. [ANIM] Câu hỏi mở đầu** (~25 s)
Hình: Request `POST /api/checkout {"total_amount": 1}` → "Checkout successful" → đơn hàng tổng 1. Bên dưới: Semgrep 0 findings, ZAP baseline 0 alerts.
> "Một người dùng đã đăng nhập gửi request thanh toán với tổng tiền do chính họ đặt: 1 đồng. EShop lưu đơn hàng giá 1 đồng. Semgrep và ZAP baseline đều im lặng. Vậy tool nào tìm ra lỗi nào, và việc gì bạn vẫn phải tự kiểm bằng tay?"

**2. [ANIM] Security testing là gì** (~25 s)
Hình: Chuỗi chữ: Assets → Threats and weaknesses → Risk → Fix.
> "Security testing là kiểm thử phi chức năng, nhằm tìm lỗ hổng, mối đe dọa và rủi ro của ứng dụng. Mục tiêu rất đơn giản: Tìm ra lỗi trước kẻ tấn công, rồi đẩy việc sửa lỗi."

**3. [ANIM] Tìm ra mới là nửa dễ** (~30 s)
Hình: 13 findings tách thành 9 real (3 nguyên nhân gốc), 2 false positive, 2 real nhưng không đáng kể.
Why: *Số finding của tool không phải số lỗi.*
> "Trên EShop, 13 ruleset của Semgrep cho ra 13 finding. 9 cái là thật, nhưng chỉ đến từ 3 nguyên nhân gốc: Khóa JWT viết cứng trong code, mã reset mật khẩu yếu, và một lỗi SQL injection. 2 cái là false positive. Vì vậy kỹ năng cốt lõi là triage: Thật, false positive hay cần thêm thông tin, rồi chứng minh những lỗi thật."

**4. [ANIM] 6 nguyên lý bảo mật** (~75 s, mỗi dòng hiện lần lượt)
Hình: Bảng 3 cột "Nguyên lý | Nghĩa là | Ví dụ EShop" (slide "Six principles that security testing protects"; ví dụ EShop lấy từ notes của slide), mỗi dòng hiện lần lượt.
Why: *Biết nguyên lý nào bị vi phạm thì biết lỗi đó gây hại gì, và ưu tiên sửa lỗi nào trước.*
> "Sáu nguyên lý, nguyên lý nào cũng bị vi phạm ở đâu đó trong EShop. Bảo mật, nghĩa là chỉ người được phép mới xem được dữ liệu: Ở EShop, ai cũng đọc được đơn hàng mà không cần đăng nhập. Toàn vẹn, nghĩa là người không có quyền thì không sửa được dữ liệu: Checkout lại lưu tổng tiền do client gửi. Xác thực, nghĩa là kiểm được ai đang truy cập: Khóa JWT nằm trong source code, nên ai cũng giả được đăng nhập. Phân quyền, nghĩa là quyền truy cập đi theo vai trò: Không route nào kiểm tra role. Sẵn sàng, nghĩa là hệ thống dùng được khi cần: Sai mật khẩu hai lần là tài khoản bị khóa 3 phút. Chống chối bỏ, nghĩa là không ai chối được việc mình đã làm: Không có sự kiện bảo mật nào được ghi log."

**5. [ANIM] SAST, DAST, IAST, SCA và AI** (~60 s)
Hình: Diagram trên, mỗi nhánh sáng lên khi đọc tới; cạnh mỗi nhánh hiện ô "Điểm mù" (slide "Four approaches, each with a blind spot").
Why: *Mỗi cách nhìn thấy một phần khác của hệ thống, nên mỗi cách bỏ sót một phần khác.*
> "SAST đọc source code khi app không chạy; nhóm dùng Semgrep. Điểm mù của nó: Quy tắc nghiệp vụ, code bị thiếu, và lỗi mà nó không có rule. DAST tấn công app đang chạy qua HTTP; nhóm dùng OWASP ZAP. Điểm mù: Những luồng nó không tới được; baseline scan chỉ gửi GET và không đăng nhập. IAST quan sát từ bên trong app đang chạy; điểm mù là code không bao giờ được chạy tới. Dự án này chỉ nhắc tới, không dùng. SCA tra thư viện bên thứ ba với các CVE đã biết, ví dụ npm audit; điểm mù là lỗi trong chính code của mình, nên các lỗi của nhóm không đến từ thư viện. AI đứng phía trên: Nó đọc output của các scanner cùng với code. Nhãn của AI chỉ là giả thuyết cho tới khi có người kiểm."

**6. [ANIM] OWASP Top 10:2025 và phạm vi nhóm** (~25 s)
Hình: Danh sách A01–A10, tô đậm A01, A05, A06, A09, A10 (+ SSRF trong A01).
> "Nhóm dùng OWASP Top 10 bản 2025. Group05 phụ trách A01 Broken Access Control, A05 Injection, A06 Insecure Design, A09 Logging và A10 Mishandling of Exceptional Conditions. Nhóm T09 còn lại phụ trách các mục khác."

**7. [ANIM] Tester, developer, SOC** (~25 s)
> "Tester tìm điểm yếu và chứng minh những lỗi thật. Developer sửa nguyên nhân gốc, không chỉ chặn một payload. SOC giám sát hệ thống thật, nên cần log bảo mật. Hãy nhớ: Một finding tĩnh chưa có PoC thì chỉ là giả thuyết."

**8. [ANIM] Cách xem playlist và ai trình bày phần nào** (~25 s)
Hình: 3 cột Semgrep (An, A05 + A10) / ZAP (Hương, A01) / AI (Ngọc, A06 + A09 + SSRF), mỗi cột 7 ô 00–06.
> "Mỗi tool mở đầu bằng một video ngắn: Vì sao chọn tool đó và nó tìm ra lỗi nào. Sau đó là 6 video: Khái niệm, cài đặt, demo đơn giản, demo phức tạp, data-driven, và những trường hợp tool không xử lý được. An trình bày Semgrep và các lỗi A05, A10. Hương trình bày ZAP và lỗi A01. Ngọc trình bày AI và các lỗi A06, A09, SSRF. Bắt đầu với Semgrep."

---

> **Live demo trên lớp: AI (Ngọc, 5:30–8:00)**
> - **Mở đầu (~15 s):** Câu "Trên lớp" của `ai_00_why`.
> - **Chạy live:** `ai_04` cảnh 2 (gửi Prompt D với FR-09 trong một phiên mới, khoảng 40 s; trong lúc chờ thì giải thích prompt), cảnh 3 (đọc 4 lỗi), cảnh 4 (1 request PowerShell xác nhận #40, #41).
> - **Ghi nhớ:** Đăng nhập Claude trước buổi và cần mạng. Câu trả lời mỗi lần chạy có thể khác bản đã lưu: Đọc câu trả lời thật, rồi đối chiếu với bản đã lưu. Request PowerShell cần backend đang chạy và database vừa reseed.
> - **Dự phòng:** Câu trả lời đã lưu `scripts/ai_triage/promptD_fr09_claude_output.md`; video `ai_04_complex_demo` cảnh 2–4.

### 1.1 `ai_00_why`: Dùng AI để làm gì, vì sao chọn Claude, tìm ra lỗi nào (1:30)

**Mục tiêu:** Trước khi xem demo, biết AI giải quyết việc gì, vì sao nhóm chọn Claude, và trên EShop nó giúp tìm ra lỗi nào.
**Tóm tắt (mô tả YouTube):** Mục đích: Triage output của scanner và rà quy tắc nghiệp vụ mà scanner không có rule. Vì sao Claude: Một prompt template dùng chung cho output của mọi tool, không phụ thuộc nền tảng, khớp nhãn tham chiếu 11/11 khi so với ChatGPT, Gemini. Lỗi tìm ra: Gán nhãn 13 finding Semgrep, 7 lỗi A06, thiếu log A09.

**1. [ANIM] Mục đích** (~25 s)
Hình: Một chồng finding của scanner → hàng đợi "phải kiểm tay"; bên cạnh là tài liệu yêu cầu mà scanner không đọc.
Why: *Scanner cho ra nhiều finding nhưng không biết cái nào thật, và không đọc yêu cầu nghiệp vụ.*
> "Scanner cho ra rất nhiều finding, và người phải xem từng cái. Scanner cũng không đọc tài liệu yêu cầu, nên lỗi logic nghiệp vụ không bao giờ được báo. Nhóm dùng AI cho hai việc này: Triage output của scanner, và đối chiếu code với yêu cầu."

**2. [ANIM] Vì sao chọn Claude** (~35 s)
Hình: Bảng 3 dòng (từ đề xuất S1 `Group05_Tool_Survey_Proposal.md` mục 2–4 và `scripts/ai_triage/comparison_6_runs.md`): Một template cho mọi tool | Không cần nền tảng hay SCM, không giới hạn 60 credit như Semgrep Multimodal | 11/11 so với 10/11 của ChatGPT, Gemini (mỗi cách chạy 1 lần).
> "Vì sao Claude? Thứ nhất, nó nhận output của bất kỳ tool nào qua một prompt template cố định, nên cùng một template dùng được cho cả Semgrep và ZAP. Thứ hai, không phụ thuộc nền tảng: AI có sẵn trong Semgrep cần nền tảng cloud và chỉ có 60 credit mỗi tháng. Thứ ba, nhóm chạy cùng một prompt trên ChatGPT và Gemini: Claude khớp nhãn tham chiếu 11 trên 11, các cách còn lại 10. Mỗi cách chỉ chạy một lần, nên đây không phải bảng xếp hạng."

**3. [ANIM] Tìm ra lỗi nào trên EShop** (~25 s)
Hình: Bảng: 13 finding Semgrep → nhãn khớp 11/11 | A06 #38–#44 (Prompt D) | A09 thiếu log (review log) | alert ZAP (cùng Prompt A).
> "Trên EShop, AI gán nhãn cho 13 finding của Semgrep và cho alert của ZAP. Nó tìm ra 7 lỗi thiết kế A06, như checkout tin tổng tiền của client và các luật coupon sai, và chỉ ra rằng không sự kiện bảo mật nào được ghi log. Mọi kết luận đều được một thành viên kiểm lại."

**4. [ANIM] Lộ trình** (~5 s)
> "Sáu video tiếp theo đi từ khái niệm tới những lần AI dẫn sai."

**Trên lớp (Ngọc nói trước phần demo AI, khoảng 15 s):** "AI dùng để triage output của scanner và tìm lỗi logic mà scanner không có rule. Nhóm chọn Claude vì một template dùng cho mọi tool và khớp nhãn tham chiếu 11/11. Demo: Prompt D tìm 4 lỗi coupon mà Semgrep và ZAP bỏ sót."

---

### 1.2 `ai_01_concepts`: AI làm được gì và không làm được gì (3:30)

**Mục tiêu:** Biết AI làm được gì và không làm được gì trong security testing, 4 khái niệm dùng trong 5 video sau, và các lỗi A06, A09, SSRF là gì.
**Tóm tắt (mô tả YouTube):** AI gán nhãn cho finding của scanner và rà code theo quy tắc nghiệp vụ, nhưng không thấy được code không được đưa vào và không chứng minh được gì. Bốn khái niệm: Prompt template, input, nhãn tham chiếu, human in the loop. A06, A09, SSRF: Không có mẫu code để scanner bắt.

```mermaid
flowchart LR
  A["Finding của scanner<br/>(Semgrep, ZAP)"] --> P["Prompt template<br/>A triage, B PoC, C fix, D logic"]
  K["Code thật kèm file:line"] --> P
  P --> AI["Câu trả lời của AI<br/>REAL / FP / NEED MORE INFO"]
  AI --> R{"Khớp nhãn tham chiếu<br/>do người gán?"}
  R -->|"khớp"| V["Xác nhận bằng request thật"]
  R -->|"không khớp"| G["Đi đọc code"]
```

**1. [ANIM] AI làm được / không làm được** (~40 s)
Hình: Bảng 2 cột "Can do / Cannot do" (slide "Fast at triage, proves nothing by itself").
> "AI gán được nhãn thật, false positive hoặc cần thêm thông tin cho từng finding của scanner, kèm lý do trích từ code. Nó đối chiếu được code với một yêu cầu viết sẵn, và nháp được PoC hoặc bản sửa. Nhưng nó không thấy code bạn không đưa cho nó, và nó không chứng minh được gì. Nó cũng không thay được scanner: Nó đọc output của scanner, nên vẫn phải quét trước."

**2. [ANIM] Khi nào dùng** (~20 s)
Why: *AI nhanh nhất ngay sau khi quét, và phủ được quy tắc nghiệp vụ mà scanner không có rule.*
> "Dùng AI ngay sau khi quét, để triage. Và dùng cho quy tắc nghiệp vụ, chỗ Semgrep và ZAP im lặng. AI chính của nhóm là Claude, đem so với ChatGPT và Gemini trên cùng một prompt."

**3. [ANIM] Ý 1: Prompt template** (~20 s)
> "Một: Prompt template. Bốn prompt dùng lại được: A để triage, B để nháp PoC, C để nháp bản sửa, D để rà logic nghiệp vụ. Cùng một nội dung được dùng lại, nên kết quả so sánh được với nhau."

**4. [ANIM] Ý 2: Input = finding + code thật** (~25 s)
Why: *Không đăng nhập thì JSON của Semgrep giấu code ("requires login"), AI chỉ còn cách đoán.*
> "Hai: Input là finding cộng với code thật, có file và số dòng. Khi không đăng nhập, JSON của Semgrep thay đoạn code bằng chữ 'requires login', nên nhóm phải chép code vào lại. Nếu không, AI chỉ có thể đoán."

**5. [ANIM] Ý 3: Nhãn tham chiếu** (~20 s)
> "Ba: Nhãn tham chiếu. Trước khi chấm bất kỳ AI nào, một người gán nhãn cho cùng các finding đó, theo phân loại của NIST SP 500-297: Thật, không phải điểm yếu, chưa rõ, đúng nhưng không đáng kể."

**6. [ANIM] Ý 4: Human in the loop** (~20 s)
Hình: Diagram trên chạy hết vòng.
> "Bốn: Human in the loop. Output của AI chỉ là bản nháp. Một thành viên kiểm lại với code hoặc với response thật của EShop."

**7. [ANIM] Các lỗi Ngọc phụ trách: A06, A09, SSRF** (~65 s)
Hình: 3 ô, mỗi ô: Tên lỗi, nguyên lý bị vi phạm, 1 ví dụ EShop, 1 CVE thật (slide "A06: Put the requirement next to the code", "A09: Find the log calls in the server", "SSRF: Find every place the server calls a URL"): A06 checkout lưu tổng tiền của client (#38), CVE-2025-6025; A09 không ghi log sự kiện bảo mật nào, CVE-2022-30305; SSRF không có chỗ nào server gọi URL do người dùng gửi, CVE-2025-57822. Dưới mỗi ô thêm dòng "Dấu hiệu → cách tìm" (bảng của slide "What to look for: Each item has a sign").
Why: *Đây là các lỗi không có mẫu code để scanner bắt, nên AI (đọc yêu cầu cạnh code) và người (grep, đọc code) là cách chính để tìm.*
> "Các lỗi Ngọc phụ trách. A06 Insecure Design: Code chạy đúng nhưng thiết kế sai, ví dụ server lấy tổng tiền do client gửi thay vì tự tính; vi phạm toàn vẹn. A09 Logging và Alerting: Đăng nhập sai hay truy cập bị từ chối không để lại dấu vết, nên tấn công không ai thấy; vi phạm chống chối bỏ. SSRF: Server gọi tới một URL do người dùng điều khiển; EShop không có chỗ nào như vậy, và chỉ grep mới chứng minh được điều đó. Scanner không có mẫu code cho cả ba loại này, nên cần biết dấu hiệu để tự tìm. A06: Server tin một giá trị lẽ ra nó phải tự tính; đặt yêu cầu cạnh code, nhờ AI đọc, rồi sửa request để thử. A09: Một sự kiện bảo mật không có lệnh ghi log; grep các lệnh log trong server. SSRF: Server gọi một URL lấy từ request; grep mọi lời gọi HTTP ra ngoài. Video tiếp theo: Chuẩn bị input."

---

### 1.3 `ai_02_setup`: Chuẩn bị input cho AI (3:00)

**Mục tiêu:** Tạo được file input gồm 13 finding thật của EShop, sẵn sàng gửi cho AI.
**Tóm tắt (mô tả YouTube):** Quét EShop bằng 13 ruleset của Semgrep, gộp 13 file JSON thành một input có code thật (13 finding không trùng, F1 đến F13), và các luật an toàn khi gửi prompt.

```mermaid
flowchart LR
  R["13 ruleset"] -->|"mỗi ruleset một lần docker run"| J["13 file JSON"]
  J -->|"build_semgrep_input.py"| M["semgrep_13_findings_input.md<br/>F1..F13 + code"]
  M --> P["Prompt A (video sau)"]
```

**1. [REC] Mở prompt template** (~30 s)
Hình: Mở `scripts/ai_prompt_template.md`, cuộn qua Prompt A–D.
Why: *Cả nhóm gửi cùng một nội dung, nên các câu trả lời so sánh được.*
> "Đầu tiên, mở prompt template dùng chung. Mỗi prompt có chỗ trống trong ngoặc nhọn, như TOOL_NAME. Nhóm không viết lại prompt cho từng lần chạy; chỉ điền vào chỗ trống."

**2. [REC] Quét 13 ruleset** (~45 s, cắt đoạn chờ)
Hình: Dán vòng lặp `for rs in ...` (notes của slide "Three steps: Scan, build input, prompt"), Enter, kết quả: `ls` ra 13 file `semgrep_*.json`.
Why: *Mỗi ruleset chạy riêng thì thấy được ruleset nào tìm ra gì.*
> "Tiếp theo là finding thật. Vòng lặp này chạy Semgrep một lần cho mỗi ruleset, tổng cộng 13 ruleset, và lưu từng kết quả thành JSON. Chạy riêng từng cái thì thấy được ruleset nào tìm ra gì. Kết quả là 13 file JSON."

**3. [REC] Ghép input** (~40 s)
Hình: Chạy `python scripts/ai_triage/build_semgrep_input.py ... --out scripts/ai_triage/semgrep_13_findings_input.md`; mở file kết quả, chỉ F1 và đoạn code có số dòng.
Why: *Bỏ trùng và chép code thật vào, để AI đọc code thay vì đoán.*
> "Script này gộp 13 file, bỏ các finding trùng và chép code thật kèm số dòng. Kết quả: Một file Markdown với 13 finding không trùng, từ F1 đến F13. Để ý là trong file không có nhãn của người, để AI không bị dẫn dắt."

**4. [ANIM] Luật an toàn** (~30 s)
Hình: 3 dòng: Không secret, token, MSSV; ≤ 20 finding mỗi prompt; lưu mọi prompt và câu trả lời gốc.
> "Ba luật trước khi gửi bất cứ thứ gì. Không bao giờ dán secret, token hay MSSV. Mỗi prompt tối đa khoảng 20 finding. Và lưu mọi prompt cùng câu trả lời gốc vào repo, để ai cũng chạy lại được. Tiếp theo: Gửi Prompt A."

---

### 1.4 `ai_03_simple_demo`: Prompt A trên 13 finding của Semgrep (3:00)

**Mục tiêu:** Gửi Prompt A, đọc câu trả lời, biết việc nào người phải kiểm.
**Tóm tắt (mô tả YouTube):** Một phiên Claude mới nhận Prompt A cùng 13 finding; khoảng 52 giây là gán nhãn xong. Nhãn khớp nhãn tham chiếu 11/11 finding được chấm; cột "Human check" trở thành danh sách việc của tester.

**1. [REC] Mở phiên mới** (~20 s)
Why: *Phiên mới chỉ thấy prompt của bạn, nên việc làm trước đó không lẫn vào câu trả lời.*
> "Mở một chat mới hoặc một phiên Claude Code mới. Phiên mới chỉ thấy prompt của bạn, nên những gì làm trước đó không ảnh hưởng tới câu trả lời."

**2. [REC] Dán Prompt A + input** (~40 s)
Hình: Dán Prompt A với `{TOOL_NAME}` = Semgrep, rồi nội dung `semgrep_13_findings_input.md`; dừng ở phần luật của prompt.
Why: *Các luật trong prompt cấm AI bịa CVE, file hay số dòng.*
> "Dán Prompt A với tên tool là Semgrep, rồi tới file input. Với mỗi finding, prompt hỏi: Nhãn, lý do trích từ code, mã OWASP và CWE chỉ khi chắc chắn, và việc người phải kiểm. Prompt cũng cấm bịa CVE, file hay số dòng."

**3. [REC] Câu trả lời** (~30 s)
Hình: Kết quả hiện ra, ghi thời gian (~52 s).
> "Câu trả lời về sau khoảng 52 giây. Mỗi finding một khối."

**4. [REC + ANIM] Đọc 3 finding mẫu** (~60 s)
Hình: Chỉ F10, F8, F3 trong câu trả lời; animation đặt cạnh nhãn tham chiếu.
Why: *So từng nhãn với code, không tin vào giọng văn chắc chắn.*
> "F10, câu SQL ghép chuỗi ở server dòng 144: Thật, vì tham số search đi thẳng vào câu truy vấn. F8, tấn công timing: False positive, vì token được so với null, không phải với một secret. F3, thiếu chống CSRF: False positive, vì token đi trong header, không phải cookie."

**5. [ANIM] Kết quả và việc tiếp theo** (~30 s)
Hình: 11/11 khớp; F5, F13 không chấm; cột "Human check" thành checklist.
> "Nhãn khớp nhãn tham chiếu 11 trên 11 finding được chấm. Hãy đọc cột 'Human check' như danh sách việc cần làm: Mỗi nhãn thật vẫn cần một request trên EShop. Video sau: AI tìm ra lỗi mà không scanner nào báo."

---

### 1.5 `ai_04_complex_demo`: Logic nghiệp vụ, request thật, bản sửa của AI (4:30)

**Mục tiêu:** Dùng Prompt D tìm lỗi logic mà Semgrep và ZAP bỏ sót, xác nhận bằng request thật, so bản sửa của AI với bản sửa thật.
**Tóm tắt (mô tả YouTube):** Prompt D đọc yêu cầu coupon FR-09 và các handler của nó: Khoảng 40 giây ra 4 lỗi (#39 đến #42) mà Semgrep và ZAP baseline bỏ sót. Request thật xác nhận #39 đến #41; #42 xác nhận bằng cách đọc code. Bản sửa của Prompt C được so với bản sửa thật của An.

```mermaid
flowchart LR
  REQ["Yêu cầu FR-09<br/>(README dòng 110-138)"] --> D["Prompt D"]
  CODE["Handler coupon<br/>server.js 362-454"] --> D
  D --> H["4 giả thuyết #39-#42"]
  H -->|"request PowerShell"| OK["#39, #40, #41 xác nhận"]
  H -->|"đọc code"| OK2["#42 xác nhận bằng code"]
```

**1. [ANIM] Vì sao scanner không thấy lỗi logic** (~30 s)
Why: *Quy tắc nghiệp vụ nằm trong tài liệu yêu cầu; scanner không bao giờ đọc tài liệu đó.*
> "Scanner so khớp mẫu code. Một quy tắc coupon như 'đơn tối thiểu 300 nghìn' nằm trong tài liệu yêu cầu, không nằm trong một mẫu code nào. Nên nhóm đưa cho AI cả hai: Yêu cầu và code."

**2. [REC] Gửi Prompt D** (~50 s)
Hình: Mở `scripts/ai_triage/promptD_fr09_*`: Phần FR-09 (README dòng 110–138) + `server.js:362–454`; gửi trong phiên mới.
> "Prompt D nhận yêu cầu coupon FR-09, dòng 110 đến 138 của README, và các handler coupon, server dòng 362 đến 454. Prompt hỏi: Code vi phạm yêu cầu ở đâu?"

**3. [REC + ANIM] Kết quả** (~40 s)
Hình: Câu trả lời; animation bảng #39–#42 với Semgrep ✗, ZAP ✗, AI ✓.
> "Khoảng 40 giây, 4 lỗi. Điều kiện tối thiểu dùng dấu lớn hơn thay vì lớn hơn hoặc bằng. Công thức phần trăm sai. Không cần đăng nhập, và số lần dùng được kiểm bằng user id do client gửi. Và lượt dùng chỉ được ghi lại nếu client tự gọi thêm một endpoint khác. Semgrep và ZAP baseline không tìm ra lỗi nào trong số này."

**4. [REC] Xác nhận bằng request thật** (~60 s)
Hình: PowerShell, lệnh `Invoke-RestMethod` (slide "Check the AI with real requests on EShop"; lệnh trong `docs/audit/A06_A09_SSRF.md` §1) với `total_amount` 500000, rồi 300000.
Why: *Finding của AI là giả thuyết cho tới khi request thật cho thấy hành vi đó.*
> "Mọi khẳng định của AI đều là giả thuyết, nên nhóm chạy lại trên EShop local. Không đăng nhập, không user id, tổng 500 nghìn: Thành công, giảm giá âm 4 triệu 500 nghìn. Lỗi 40 và 41 được xác nhận. Đúng bằng mức tối thiểu 300 nghìn: HTTP 400. Lỗi 39 được xác nhận. Lỗi 42 nhóm xác nhận bằng cách đọc code."

**5. [ANIM] Giới hạn của input** (~20 s)
> "Prompt D bỏ sót lỗi 38, checkout tin tổng tiền của client, vì handler đó không có trong input. Khi được đưa handler checkout, nó tìm ra lỗi này trong khoảng 27 giây."

**6. [REC + ANIM] Bản sửa của AI và bản sửa thật (Prompt C)** (~60 s)
Hình: `scripts/ai_triage/demo_n04_promptC_sqli_output.md` cạnh `scripts/poc_fix_comparison.md` §3.1; animation bảng so sánh.
Why: *Bản sửa chỉ được nhận khi lần chạy thật cho thấy tấn công không còn hiệu quả.*
> "Prompt C nháp bản sửa cho lỗi SQL injection ở dòng 144. Cùng cách sửa nguyên nhân gốc như bản của An: Truyền tham số và trả lỗi chung chung. Nhưng AI bỏ mất log phía server, và nó chỉ đoán là PoC giờ sẽ thất bại. Bản sửa của An được chạy trên database thật: Tìm kiếm bình thường trả về 1 dòng; cả hai payload injection trả về 0 dòng."

---

### 1.6 `ai_05_data_driven`: Một prompt, nhiều input (3:00)

**Mục tiêu:** Áp 3 phần môn yêu cầu (Record & Playback, Data-driven, Checkpoints) cho AI; thấy cùng prompt chạy trên output ZAP.
**Tóm tắt (mô tả YouTube):** Prompt gửi đi được lưu nguyên văn và chạy lại y hệt; cùng Prompt A chạy trên 4 alert của ZAP mà không sửa gì; mỗi câu trả lời được chấm theo nhãn tham chiếu. Sáu cách chạy: 0 kết luận ngược.

**1. [ANIM] 3 phần với AI** (~30 s)
Hình: Cột AI của slide chung "Record & Playback, Data-driven, Checkpoints".
> "Ba phần môn học yêu cầu. Record and playback: Prompt gửi đi được lưu nguyên văn và chạy lại y hệt. Data-driven: Một template, nhiều input. Checkpoints: Mọi câu trả lời được chấm theo nhãn tham chiếu."

**2. [REC] Record & Playback** (~30 s)
Hình: Mở `scripts/ai_triage/promptA_sent_verbatim.txt`.
Why: *Chạy lại đúng nội dung y hệt là cách duy nhất để so các agent cho công bằng.*
> "File này là đúng nội dung nhóm đã gửi. Chạy lại y hệt trên các agent khác là cách so sánh công bằng duy nhất."

**3. [REC] Data-driven: Prompt A trên alert ZAP** (~50 s)
Hình: Mở `scripts/ai_triage/promptA_zap_filled.txt`: Chỉ `{TOOL_NAME}` = OWASP ZAP và input là 4 alert; mở câu trả lời `demo_n05_promptA_zap_output.md`.
Why: *Template dùng được cho cả output SAST lẫn DAST thì mới gọi là dùng lại được.*
> "Giờ là cùng Prompt A, tên tool là ZAP, input là 4 alert của ZAP. Không đổi gì khác. Template chạy được trên output DAST cũng như SAST, nên dùng lại được."

**4. [REC + ANIM] Checkpoints: 6 cách chạy** (~50 s)
Hình: `scripts/ai_triage/comparison_6_runs.md`; animation bảng 6 cột.
> "Checkpoints: Mỗi lần chạy được chấm theo nhãn tham chiếu. Claude khớp 11 trên 11, năm cách chạy còn lại khớp 10. Không có kết luận ngược, không bịa file hay CVE. Mọi chỗ khác nhau đều là 'cần thêm thông tin' do thiếu code. Mỗi cách chỉ chạy một lần, nên đây là mô tả các lần chạy này, không phải xếp hạng."

---

### 1.7 `ai_06_failure_modes`: Khi AI dẫn sai + tổng kết playlist (3:40)

**Mục tiêu:** Nhận ra 3 kiểu AI dẫn sai và cách phòng.
**Tóm tắt (mô tả YouTube):** Chắc chắn hơn bằng chứng (4/6 lần chạy gọi lời gọi HTTP tới localhost là "an toàn"); mã OWASP/CWE sai (mọi lần chạy có đưa mã đều sai ít nhất một cặp; trên alert ZAP sai 2/4); chỉ tốt bằng input (race condition ở đăng nhập và lỗi #38 bị bỏ sót vì không có code). Cuối video: Tổng kết cả playlist, tool nào tìm ra lỗi nào.

**1. [ANIM] Chắc chắn hơn bằng chứng** (~35 s)
Hình: Cột trái của slide "When AI answers can mislead".
> "Thứ nhất: Chắc chắn hơn bằng chứng. Bốn trên sáu lần chạy gọi finding HTTP tới localhost là 'an toàn', nói một cách tuyệt đối. Nhãn tham chiếu ghi là đúng nhưng không đáng kể, và chỉ trong script test local này. Cách phòng: Chấm AI theo nhãn do người duyệt."

**2. [ANIM] Mã OWASP, CWE sai** (~25 s)
Hình: Cột giữa của slide.
> "Thứ hai: Mã phân loại sai. Mọi lần chạy có đưa mã OWASP với CWE đều sai ít nhất một cặp; trên output ZAP, sai 2 trên 4."

**3. [REC] Kiểm mã OWASP** (~25 s)
Hình: Trình duyệt mở top10.owasp.org, tra một mã sai trong output.
Why: *Mã phân loại là thông tin kiểm được: Tự tra, đừng chép từ AI.*
> "Cách phòng: Tra mọi mã trên trang OWASP. Mã phân loại là thông tin bạn kiểm được trong vài giây."

**4. [ANIM] Chỉ tốt bằng input** (~50 s)
Hình: Cột phải của slide; `server.js:35, :60` sáng lên, không nằm trong input (dòng 54 có trong đoạn code của F6).
> "Thứ ba: AI chỉ tốt bằng input của nó. Không lần chạy nào thấy race condition trên bộ đếm khóa đăng nhập, vì input bỏ qua các dòng đó. Một người tìm ra nó bằng cách đọc cả hàm. Prompt D bỏ sót lỗi 38 cũng vì lý do này."

**5. [ANIM] Cách phòng** (~20 s)
> "Đưa nguyên cả hàm, chấm AI theo nhãn đã được duyệt, và coi 'cần thêm thông tin' là 'phải đi xem', không bao giờ là 'an toàn'."

**6. [ANIM] Tổng kết cả playlist: Tool nào tìm ra lỗi nào** (~50 s)
Hình: Bảng của slide "Which way finds which kind of bug": Hàng A05, A10, A01, A06, A09; cột Thủ công / Semgrep / ZAP / AI; sau đó 3 ý của slide "Three things to remember in security testing".
Why: *Video cuối của playlist; người xem cần một bức tranh chung để biết khi nào dùng tool nào.*
> "Tổng kết cả playlist. Semgrep chỉ tìm ra lỗi injection sau khi có custom rule. ZAP chỉ tìm ra 5 lỗi phân quyền khi có checkpoint với danh tính thứ hai. Lỗi thiết kế và thiếu log thì không scanner nào thấy; AI tìm ra khi được đưa yêu cầu cạnh code. Ba điều cần nhớ. Một: Mỗi tool chỉ thấy một phần lỗi. Hai: Triage tốn công hơn quét. Ba: AI nhanh, nhưng mọi kết luận phải được kiểm bằng request thật."

---

## 2. An: Semgrep (SAST)

> **Live demo trên lớp: Semgrep (An, 0:30–3:00)**
> - **Mở đầu (~15 s):** Câu "Trên lớp" của `semgrep_00_why`.
> - **Chạy live:** `semgrep_03` cảnh 1–2 (quét `p/owasp-top-ten`, đọc dòng `3 findings`), `semgrep_04` cảnh 1 (mở `server.js:144`) và cảnh 4 (chạy custom rule).
> - **Ghi nhớ:** `--config p/owasp-top-ten` tải rule từ registry của Semgrep nên cần mạng; nếu mạng yếu thì nói kết quả của ruleset bằng slide và chỉ chạy custom rule (file rule nằm trong repo). Thêm `--metrics=off`. Trong Git Bash nhớ `MSYS_NO_PATHCONV=1` và `$(pwd -W)`.
> - **Dự phòng:** Video `semgrep_03_simple_demo` và `semgrep_04_complex_demo` cảnh 4.

### 2.0 `semgrep_00_why`: Dùng Semgrep để làm gì, vì sao chọn, tìm ra lỗi nào (1:30)

**Mục tiêu:** Trước khi xem demo, biết Semgrep giải quyết việc gì, vì sao nhóm chọn nó, và trên EShop nó giúp tìm ra lỗi nào.
**Tóm tắt (mô tả YouTube):** Mục đích: Tìm mẫu code nguy hiểm trong source code mà không cần chạy app. Vì sao Semgrep CE: Miễn phí, chạy local trong vài giây, có ruleset OWASP, custom rule viết bằng YAML, kết quả lặp lại được. Lỗi tìm ra: Khóa JWT viết cứng, SQL injection, 4 sink XSS, lộ lỗi SQL (A10).

**1. [ANIM] Mục đích** (~20 s)
Hình: Source code EShop → kính lúp → các dòng nguy hiểm sáng lên.
Why: *Phần lớn lỗ hổng của EShop nằm ngay trong source code, nên đọc code là cách tìm sớm và rẻ nhất.*
> "Phần lớn lỗ hổng của EShop nằm ngay trong source code: SQL ghép chuỗi, khóa bí mật viết cứng, HTML thô. Semgrep dùng để tìm các mẫu code đó ngay từ source, trước khi app chạy."

**2. [ANIM] Vì sao chọn Semgrep CE** (~35 s)
Hình: Bảng tiêu chí của đề xuất S1 (`Group05_Tool_Survey_Proposal.md` mục 3): Chi phí, độ khó học, độ phù hợp EShop; Semgrep CE so với Snyk Code (dự phòng) và Semgrep Multimodal.
> "Vì sao Semgrep CE? Nó miễn phí và mã nguồn mở. Nó chạy local, quét cả EShop trong vài giây mà không cần dựng app. Nó có sẵn ruleset OWASP, và khi ruleset bỏ sót thì tự viết rule bằng YAML, dễ học. Kết quả lặp lại được, nên so sánh được giữa các thành viên. Nhóm cũng xem Snyk Code làm dự phòng, và Semgrep Multimodal có AI tích hợp nhưng cần nền tảng cloud."

**3. [ANIM] Tìm ra lỗi nào trên EShop** (~30 s)
Hình: Bảng: Khóa JWT viết cứng (ruleset) | SQLi `server.js:144` (custom rule) | 4 sink XSS (custom rule) | lộ lỗi SQL A10 (custom rule) | ✗ phân quyền, logic nghiệp vụ, thiếu log.
> "Trên EShop, ruleset tìm ra khóa JWT viết cứng. Custom rule tìm ra lỗi SQL injection ở ô tìm kiếm, cả 4 sink XSS, và chỗ gửi lỗi SQL về client. Semgrep không tìm ra lỗi phân quyền, lỗi logic hay việc thiếu log: Những lỗi đó là phần của ZAP và AI."

**4. [ANIM] Lộ trình** (~5 s)
> "Sáu video tiếp theo đi từ khái niệm tới những lần Semgrep dẫn sai."

**Trên lớp (An nói trước phần demo Semgrep, khoảng 15 s):** "Semgrep đọc source code để tìm mẫu code nguy hiểm, không cần chạy app. Nhóm chọn nó vì miễn phí, quét vài giây, và tự viết rule được. Demo: Ruleset OWASP bỏ sót lỗi injection, custom rule thì bắt được."

### 2.1 `semgrep_01_concepts`: Semgrep là gì (3:30)

**Mục tiêu:** Hiểu Semgrep đọc code thế nào, khi nào dùng, khi nào không, 4 khái niệm rule, ruleset, finding, triage, và các lỗi A05, A10 là gì.
**Tóm tắt (mô tả YouTube):** Semgrep đọc source code mà không chạy app và báo những đoạn code khớp với rule. Nó không thấy quy tắc nghiệp vụ hay code bị thiếu. Trên EShop, ruleset OWASP tìm ra 0 trong 7 lỗi A05/A10; 3 custom rule tìm ra 5 lỗi (20 finding); 2 lỗi còn lại phải đọc code.

```mermaid
flowchart LR
  SRC["server.js, App.jsx"] -->|"parse"| T["Cây cú pháp"]
  RULE["Rule (YAML):<br/>pattern + message + CWE"] --> M{"Khớp pattern?"}
  T --> M
  M -->|"khớp"| F["Finding:<br/>rule id, file:line, code"]
  F --> TR["Triage: REAL / FP / NEED MORE INFO"]
```

**1. [ANIM] SAST đọc code đứng yên** (~30 s)
Why: *Không cần app chạy, nên Semgrep kiểm được mọi commit trong vài giây.*
> "Semgrep là tool SAST: Nó đọc source code mà không chạy app. Nó biến code thành cây cú pháp và báo mọi chỗ khớp với một rule. Vì không cần chạy gì, nó kiểm được mọi commit trong vài giây."

**2. [ANIM] Dùng được / không thấy** (~35 s)
Hình: Bảng 2 cột "Sees / Cannot see" (slide đầu chương).
> "Semgrep mạnh ở các mẫu code: SQL ghép từ chuỗi, sink nguy hiểm, secret viết cứng, kèm chính xác file và số dòng. Nó không thấy quy tắc nghiệp vụ, như 'server phải tự tính tổng tiền', hay code bị thiếu, như một lệnh ghi log hay một bước kiểm tra role không ai viết. Và nó không thấy lỗi mà không rule nào mô tả."

**3. [ANIM] Rule, ruleset** (~30 s)
Hình: Diagram trên, ô Rule mở ra thành YAML ngắn.
> "Rule gồm một pattern, một message và metadata như CWE và OWASP, viết bằng YAML. Ruleset là một nhóm rule có tên trong registry, ví dụ p/owasp-top-ten. Cẩn thận: Tên của ruleset không nói gì về độ phủ của nó."

**4. [ANIM] Finding, triage** (~30 s)
> "Finding là một chỗ khớp: Rule id, file và số dòng, đoạn code khớp. Triage là gán nhãn thật, false positive hoặc cần thêm thông tin cho từng finding, và gom finding theo nguyên nhân gốc trước khi đếm."

**5. [ANIM] Các lỗi An phụ trách: A05 Injection, A10** (~60 s)
Hình: 2 ô (slide "A05: Find input glued into SQL or HTML" và "A10: Find errors that leak or get ignored"): A05 với SQLi `server.js:144` và 4 sink XSS `dangerouslySetInnerHTML`, CVE-2023-34362 (MOVEit, SQLi); A10 với lỗi SQL gửi thẳng về client (`server.js:149`), import CSV không có transaction, callback bỏ qua `err`. Dưới mỗi ô thêm dòng "Dấu hiệu → cách tìm" (bảng của slide "What to look for: Each item has a sign").
Why: *Biết lỗi trông thế nào trong code thì mới biết rule cần khớp với cái gì.*
> "Các lỗi An phụ trách. A05 Injection: Input không tin cậy bị hiểu thành code. SQL injection: Ô tìm kiếm ghép chữ người dùng thẳng vào câu SQL, nên input đổi được câu truy vấn. XSS: Chữ người dùng nhập được hiển thị như HTML, nên script chạy trong trình duyệt của nạn nhân. A10 là xử lý lỗi sai: Lỗi SQL bị gửi nguyên văn về client, hoặc dữ liệu bị thay đổi dở dang khi có lỗi. Cả hai vi phạm bảo mật và toàn vẹn. Dấu hiệu để tìm: Với A05, input của người dùng được ghép thẳng vào SQL hoặc HTML; tìm bằng grep hoặc rule Semgrep, rồi gửi payload để chứng minh. Với A10, lỗi bị gửi về client, bị bỏ qua, hoặc dừng giữa chừng; gửi input xấu và grep chỗ xử lý err."

**6. [ANIM] Trên EShop** (~25 s)
Hình: 7 lỗi A05/A10: 5 ô xanh (custom rule), 2 ô cam (review code).
> "Trên EShop, ruleset OWASP không tìm ra lỗi nào trong 7 lỗi injection và xử lý lỗi của nhóm. Ba custom rule tìm ra 5 lỗi, tổng cộng 20 finding. 2 lỗi còn lại, import CSV không có transaction và callback bỏ qua lỗi, phải đọc code mới thấy: Không mẫu code nào cho thấy một bước bị thiếu. Các video sau cho thấy làm thế nào."

### 2.2 `semgrep_02_setup`: Cài Semgrep bằng Docker (2:00)

**Mục tiêu:** Chạy được Semgrep 1.180.0 trên Windows bằng Docker.
**Tóm tắt (mô tả YouTube):** Chạy image đã ghim phiên bản `semgrep/semgrep:1.180.0`, kiểm phiên bản, và sửa lỗi hay gặp nhất (Docker Desktop chưa chạy). Cách dự phòng: pip.

**1. [ANIM] Vì sao Docker và vì sao ghim phiên bản** (~30 s)
Why: *Windows không chạy Semgrep trực tiếp; ghim phiên bản thì mọi thành viên ra cùng kết quả.*
> "Semgrep không chạy trực tiếp trên Windows, nên nhóm dùng Docker image chính thức. Nhóm ghim phiên bản 1.180.0, để kết quả so sánh được giữa các thành viên và giữa các tuần."

**2. [REC] Kiểm phiên bản** (~30 s)
Hình: Git Bash, `docker run --rm semgrep/semgrep:1.180.0 semgrep --version` → `1.180.0`.
> "Trong Git Bash, ở thư mục gốc của repo, chạy image và hỏi phiên bản. Output phải là 1.180.0."

**3. [REC] Lỗi hay gặp** (~30 s)
Hình: Tắt Docker Desktop, chạy lại → `failed to connect to the docker API`; bật lại, chạy lại thành công.
Why: *Đây là lỗi người mới gặp đầu tiên.*
> "Nếu thấy 'failed to connect to the docker API', tức là Docker Desktop chưa chạy. Bật nó lên rồi chạy lại đúng lệnh đó."

**4. [ANIM] Không có Docker** (~15 s)
> "Không có Docker thì cài bằng pip, cần Python 3.8 trở lên. Tiếp theo: Lần quét đầu tiên."

### 2.3 `semgrep_03_simple_demo`: Lần quét đầu với ruleset OWASP (3:00)

**Mục tiêu:** Quét EShop bằng `p/owasp-top-ten` và đọc được output.
**Tóm tắt (mô tả YouTube):** `p/owasp-top-ten` trên EShop: 75 rule trên 50 file, 3 finding, cùng một nguyên nhân gốc (khóa JWT viết cứng). Không lỗi nào trong 7 lỗi A05/A10 được báo, dù mọi file đều được đọc.

**1. [REC] Chạy lệnh** (~50 s)
Hình: Dán lệnh đầy đủ trong notes của slide "Three steps: Install, scan, read", dừng 3 s, chỉ vào `MSYS_NO_PATHCONV=1`, `$(pwd -W)`, `-v ...:/src -w /src`.
Why: *Git Bash tự đổi đường dẫn nếu không chặn; mount để container thấy được repo.*
> "Quét backend và hai frontend bằng ruleset OWASP. MSYS_NO_PATHCONV và pwd -W chặn Git Bash tự đổi đường dẫn. Tùy chọn -v gắn repo vào container, còn -w cho Semgrep quét từ thư mục đó."

**2. [REC] Đọc dòng tổng** (~25 s)
Hình: Dòng `Ran 75 rules on 50 files: 3 findings`; dòng parsed ~100%.
> "Dòng tổng cho biết đã kiểm bao nhiêu: 75 rule trên 50 file, 3 finding. Số dòng đọc được gần 100 phần trăm: Mọi file đều được đọc."

**3. [REC] Đọc từng finding** (~40 s)
Hình: 3 khối `hardcoded-jwt-secret`: `server.js:51`, `:105`, `test_profile.js:4`; mở `server.js` tại dòng 51.
Why: *Mở đúng dòng code trước khi tin finding.*
> "Mỗi khối là một finding: Rule id, file và số dòng, đoạn code khớp. Mở dòng đó ra trước khi tin. Cả ba đều cùng một rule, hardcoded JWT secret, nên đây là một nguyên nhân gốc: Khóa JWT nằm trong source code."

**4. [ANIM] Thứ không có trong output** (~35 s)
Hình: Danh sách 7 lỗi A05/A10 với dấu ✗.
> "Điều quan trọng nhất là thứ không có trong output. Không lỗi nào trong 7 lỗi injection và xử lý lỗi thuộc phạm vi nhóm được báo, dù mọi file đều được đọc. 0 finding không bao giờ có nghĩa là 0 lỗi. Tiếp theo: Tự viết rule."

### 2.4 `semgrep_04_complex_demo`: Custom rule, từ 0 lên 20 finding (4:00)

**Mục tiêu:** Viết và chạy custom rule cho đúng sink mà ruleset công khai bỏ sót; xác nhận bằng PoC.
**Tóm tắt (mô tả YouTube):** Ba custom rule (`scripts/semgrep_eshop_rules.yaml`) tìm ra lỗi SQL injection, cả 4 sink XSS và 15 chỗ lộ lỗi SQL: 20 finding, 0 lỗi parse. `scripts/poc_injection.py` xác nhận lỗi injection trên app đang chạy.

```mermaid
flowchart LR
  H["Đọc code bằng tay:<br/>server.js:144"] --> W["Viết rule cho đúng sink đó"]
  W --> R["Chạy rule trên toàn bộ code"]
  R --> F["Mọi chỗ có cùng mẫu"]
  F --> P["PoC trên app đang chạy"]
```

**1. [REC] Phát hiện thủ công** (~40 s)
Hình: Mở `eshop-sut/backend/server.js:144`, câu SQL template string có `${searchQuery}`; biến này lấy từ `req.query.search` ở dòng 142.
Why: *Rule bắt đầu từ một lỗi thật mà bạn hiểu.*
> "Bắt đầu từ một lỗi bạn hiểu. Ở server dòng 144, chữ người dùng tìm kiếm đi thẳng vào câu SQL template string. Ruleset công khai bỏ sót chỗ này, nên nhóm viết rule cho đúng sink này, rồi rule sẽ tìm ra mọi chỗ tương tự."

**2. [REC] Đọc rule SQLi** (~45 s)
Hình: Mở `scripts/semgrep_eshop_rules.yaml`, rule `eshop-sqli-template-string`, chỉ `pattern-regex`, `message`, `metadata`.
> "Rule có id, mức độ nghiêm trọng, một message nói cho developer cách sửa, và metadata CWE, OWASP. Pattern khớp với template string có từ khóa SQL và có biến được chèn vào."

**3. [REC] Rule XSS** (~30 s)
Hình: Rule `eshop-xss-dangerously-set-innerhtml`, chỉ `pattern-not`.
Why: *Loại hằng số ra là việc mà grep thường không làm được.*
> "Rule XSS khớp dangerouslySetInnerHTML với giá trị không phải hằng số, và loại hằng số ra bằng pattern-not. Đây là việc mà tìm kiếm chữ thông thường không làm được."

**4. [REC] Chạy custom rule** (~40 s)
Hình: Lệnh chạy custom rule (User_Guide §4.2); output như slide "Our own rules catch what the ruleset missed"; dừng ở các finding.
> "Chạy file rule trên cùng các thư mục. Một lỗi SQL injection ở dòng 144. Bốn sink HTML thô, ở cả hai frontend. Và 15 chỗ gửi thông báo lỗi SQL về cho client."

**5. [ANIM] Trước / sau** (~20 s)
Hình: `p/owasp-top-ten` 0 trong phạm vi → custom rule 20, 0 lỗi parse.
> "Trước: 0 finding trong phạm vi của nhóm. Sau 3 custom rule: 20 finding, 0 lỗi parse."

**6. [REC] Xác nhận bằng PoC** (~45 s)
Hình: EShop đang chạy; `python scripts/poc_injection.py`; dừng ở dòng PASS/FAIL của các ca SQLi-0 đến SQLi-3.
Why: *Finding tĩnh là giả thuyết cho tới khi một request chứng minh nó.*
> "Finding tĩnh chỉ là giả thuyết, nên nhóm chứng minh trên app đang chạy. Script PoC gửi payload injection vào endpoint tìm kiếm và kiểm kết quả. Tìm kiếm bình thường trả về 1 sản phẩm. Payload OR 1 bằng 1 trả về cả 5 sản phẩm. Payload UNION trả về email và mật khẩu của mọi user, kể cả admin."

### 2.5 `semgrep_05_data_driven`: Record & Playback, `semgrep --test`, `--error` (3:00)

**Mục tiêu:** Làm 3 phần môn yêu cầu với Semgrep.
**Tóm tắt (mô tả YouTube):** File rule cộng image đã ghim phiên bản giúp ai cũng chạy lại được đúng lần quét đó; `semgrep --test` kiểm từng rule trên các dòng có gắn nhãn (`// ruleid:` phải khớp, `// ok:` không được khớp); `--error` trả mã thoát khác 0 để CI chặn merge.

```mermaid
flowchart LR
  T["File test:<br/>dòng // ruleid: (phải khớp)<br/>dòng // ok: (không được khớp)"] --> X["semgrep --test"]
  Y["File rule"] --> X
  X --> RES["✓ All tests passed<br/>hoặc dòng nào sai"]
```

**1. [ANIM] 3 phần với Semgrep** (~30 s)
Hình: Cột Semgrep của slide chung "Record & Playback, Data-driven, Checkpoints".
> "Ba phần môn học yêu cầu. Record and playback: File rule cộng phiên bản image đã ghim, để ai cũng chạy lại được đúng lần quét đó. Data-driven: Test rule trên các dòng có gắn nhãn. Checkpoints: Mã thoát chặn được việc merge."

**2. [REC] Đọc file test** (~40 s)
Hình: Mở `scripts/tests/eshop_rules.test.js`: dòng `// ruleid:` và `// ok:`.
Why: *Mỗi dòng có nhãn là một dòng dữ liệu: Thêm ca test bằng cách thêm một dòng.*
> "Mỗi ca test là một dòng có nhãn. Dưới 'ruleid' là câu truy vấn không an toàn: Rule phải khớp. Dưới 'ok' là câu truy vấn an toàn có placeholder: Rule không được khớp. Muốn thêm ca thì thêm một dòng."

**3. [REC] Chạy `semgrep --test`** (~40 s)
Hình: Hai lệnh, mỗi lệnh một file → `2/2: ✓ All tests passed`, `1/1: ✓ All tests passed`.
> "Mỗi lệnh chạy một file test, và semgrep test đếm theo rule, không theo dòng. File thứ nhất kiểm 2 rule, SQL injection và lộ lỗi SQL: Đạt cả 2. File thứ hai kiểm rule XSS: Đạt. Nhớ chạy từng file một: Nếu đưa cả thư mục, semgrep test bị lỗi IndexError, ở cả bản 1.180.0 và 1.182.1."

**4. [REC] Checkpoint `--error`** (~40 s)
Hình: Lệnh quét custom rule thêm `--error`, sau đó `echo $?` → khác 0.
Why: *CI đọc mã thoát; mã khác 0 thì chặn merge.*
> "Thêm --error vào lệnh quét. Khi tìm ra lỗi, mã thoát khác 0. Pipeline CI đọc mã này và chặn việc merge."

**5. [ANIM] PoC cũng data-driven** (~15 s)
> "Script PoC cũng làm theo cách này: Mỗi ca là một dòng trong bảng CASES, kèm một bước kiểm đạt hoặc không đạt."

### 2.6 `semgrep_06_failure_modes`: Khi Semgrep dẫn sai (2:30)

**Mục tiêu:** Nhận ra 3 kiểu Semgrep dẫn sai và cách phòng.
**Tóm tắt (mô tả YouTube):** Tên ruleset không phải độ phủ (`p/owasp-top-ten` 0 trên 7; chỉ `p/expressjs` tìm ra SQLi). Finding không phải lỗi: 13 finding, 9 thật nhưng chỉ 3 nguyên nhân gốc, một rule báo sai dòng. Báo động giả vì thiếu ngữ cảnh: CSRF dù token đi trong header, timing attack trên `token == null`.

**1. [ANIM] Tên ruleset không phải độ phủ** (~45 s)
Hình: Cột trái của slide "When Semgrep results can mislead".
> "Cái bẫy thứ nhất: Tên ruleset không phải độ phủ. Ruleset OWASP Top Ten không tìm ra lỗi nào trong 7 lỗi của nhóm, dù mọi file đều được đọc. Chỉ p/expressjs tìm ra lỗi SQL injection, và không ruleset nào trong 13 cái báo 4 sink HTML thô."

**2. [ANIM] Finding không phải lỗi** (~50 s)
Hình: Cột giữa của slide: 13 → 9 real → 3 nguyên nhân gốc; dòng `server.js:5–66` so với dòng 9.
> "Cái bẫy thứ hai: Số finding không phải số lỗi. 13 finding, 9 cái thật, nhưng chỉ có 3 nguyên nhân gốc; 7 cái là cùng một khóa JWT. Một rule báo khóa này ở dòng 5 đến 66; thực ra khóa nằm ở dòng 9."

**3. [REC] Báo động giả vì thiếu ngữ cảnh** (~30 s)
Hình: Mở `server.js:7` và `server.js:103` (cột phải của slide).
Why: *Kiểm điều kiện để tấn công xảy ra: CSRF cần cookie, timing attack cần một secret.*
> "Cái bẫy thứ ba: Báo động giả vì rule không biết ngữ cảnh. Rule thiếu middleware chống CSRF bắn, nhưng token đi trong header, không phải cookie. Rule tấn công timing bắn, nhưng code so token với null, không phải với một secret."

**4. [ANIM] Cách phòng** (~20 s)
> "Cách phòng: Chạy nhiều ruleset, viết rule cho các sink của framework bạn dùng, gom theo nguyên nhân gốc, mở từng vị trí, và kiểm điều kiện cần của từng kiểu tấn công."

---

## 3. Hương: OWASP ZAP (DAST)

> **Live demo trên lớp: ZAP (Hương, 3:00–5:30)**
> - **Mở đầu (~15 s):** Câu "Trên lớp" của `zap_00_why`.
> - **Chạy live:** `zap_04` cảnh 3 (mở plan, chỉ `responseCode: 403`), cảnh 4–5 (chạy `run_a01.sh`, đọc `Expected : 403 Received : 200`), cảnh 7 (áp `fix_a01.patch`, khởi động lại backend, chạy lại → `Automation plan succeeded!`). Kết quả baseline (0/5) chỉ nói bằng slide, không chạy live.
> - **Ghi nhớ:**
>   - Backend phải chạy ở `:3000`. Ghi output ra thư mục tạm (`scripts/zap/run_a01.sh eshop-sut /tmp/zap_rec`) để không ghi đè `scripts/zap/out/`.
>   - Sau khi áp patch phải **khởi động lại backend**, nếu không lần chạy "sau" vẫn lệch như trước.
>   - Nhìn positive control `GET /api/users/me` → 200. Nếu mọi request đều 403 thì token không được thay vào header (`zap_06` cảnh 3): Dừng lại và chuyển sang video.
>   - Demo xong chạy `git apply -R` để trả EShop về bản còn lỗi.
> - **Dự phòng:** Video `zap_04_complex_demo` cảnh 3–7; output đã lưu `scripts/zap/out/before/zap_a01_run.txt`, `scripts/zap/out/after/zap_a01_run.txt`.

### 3.0 `zap_00_why`: Dùng ZAP để làm gì, vì sao chọn, tìm ra lỗi nào (1:30)

**Mục tiêu:** Trước khi xem demo, biết ZAP giải quyết việc gì, vì sao nhóm chọn nó, và trên EShop nó giúp tìm ra lỗi nào.
**Tóm tắt (mô tả YouTube):** Mục đích: Test app đang chạy qua HTTP, phần mà SAST không thấy. Vì sao OWASP ZAP: Miễn phí, mã nguồn mở, gửi lại request với danh tính khác, Automation Framework chạy headless lặp lại được. Lỗi tìm ra: Cả 5 lỗi A01 (với checkpoint) và các header cấu hình sai.

**1. [ANIM] Mục đích** (~20 s)
Hình: Trình duyệt → ZAP → EShop đang chạy; ô "Semgrep không thấy: ai đang gọi request này?".
Why: *Lỗi phân quyền chỉ lộ ra khi app chạy và có người gọi với danh tính sai; đọc code đơn thuần khó thấy.*
> "Có những lỗi chỉ lộ ra khi app đang chạy: Một user thường gọi được route admin, hay đọc được đơn của người khác. Source code không nói ai đang gọi. ZAP dùng để test chính app đang chạy, qua HTTP, đúng như kẻ tấn công nhìn thấy."

**2. [ANIM] Vì sao chọn OWASP ZAP** (~35 s)
Hình: 4 dòng: Miễn phí, mã nguồn mở | Proxy: ghi lại và gửi lại request với token khác | Automation Framework: plan YAML chạy headless, có checkpoint | Docker image có sẵn add-on. Ghi chú nhỏ: Burp do nhóm T09 kia trình bày.
> "Vì sao OWASP ZAP? Nó miễn phí và mã nguồn mở, phủ nửa động của đề tài. Nó là proxy: Ghi lại mọi request và gửi lại với một token khác, đúng thứ cần để test phân quyền. Automation Framework biến bài test tay thành một plan YAML có checkpoint, chạy headless và lặp lại được. Burp do nhóm T09 kia trình bày, nên nhóm tập trung vào ZAP."

**3. [ANIM] Tìm ra lỗi nào trên EShop** (~30 s)
Hình: Bảng: Baseline → header thiếu, CORS `*`, `X-Powered-By` (thật) | Plan có checkpoint → 5 lỗi A01: route admin, ghi sản phẩm không cần đăng nhập, đọc đơn người khác, tự đặt `role`, lộ `password` | ✗ SQL injection, logic nghiệp vụ (baseline không gửi tấn công, không đăng nhập).
> "Trên EShop, baseline scan tìm ra các header cấu hình sai, như CORS mở cho mọi nguồn. Plan có checkpoint tìm ra cả 5 lỗi phân quyền: User thường gọi route admin, tạo sản phẩm không cần đăng nhập, đọc đơn của người khác, tự đặt role admin, và API trả về cả mật khẩu. Baseline không gửi tấn công và không đăng nhập, nên nó không thấy các lỗi này."

**4. [ANIM] Lộ trình** (~5 s)
> "Sáu video tiếp theo đi từ khái niệm tới những lần ZAP dẫn sai."

**Trên lớp (Hương nói trước phần demo ZAP, khoảng 15 s):** "ZAP test app đang chạy qua HTTP, phần mà Semgrep không thấy. Nhóm chọn ZAP vì miễn phí, gửi lại được request với danh tính khác, và chạy được plan có checkpoint. Demo: Baseline báo 0 lỗi phân quyền, plan có checkpoint tìm ra cả 5, sau khi sửa thì tất cả đạt."

### 3.1 `zap_01_concepts`: ZAP là gì và các ý cần biết trước (3:40)

**Mục tiêu:** Hiểu ZAP đứng ở đâu, spider, passive và active scan, alert, Automation Framework; hiểu A01 là gì và vì sao scanner khó thấy.  
**Tóm tắt (mô tả YouTube):** ZAP là proxy đứng giữa client và app đang chạy: Nó tìm URL, xem response và gửi lại request. Trình bày được 4 ý: Spider, passive và active scan, alert, plan của Automation Framework. Lỗi phân quyền cần một danh tính thứ hai và câu trả lời mong đợi.

```mermaid
flowchart LR
  B["Trình duyệt hoặc script"] -->|"request"| Z["ZAP proxy<br/>ghi lại mọi request"]
  Z -->|"chuyển tiếp"| E["EShop<br/>:5173 web, :3000 API"]
  E -->|"response"| Z
  Z -->|"response"| B
  Z --> AL["Alert: risk, CWE, URL, evidence"]
```

**1. [ANIM] DAST và vị trí của ZAP** (~35 s)
Why: *ZAP chỉ thấy lưu lượng thật, nên app phải đang chạy.*
> "OWASP ZAP là tool DAST. Nó đứng giữa client và app đang chạy, như một proxy. Nó tìm URL, xem từng response, và có thể gửi lại hoặc sửa request. Nó không bao giờ đọc source code, nên app phải đang chạy."

**2. [ANIM] Dùng được / không thấy** (~30 s)
Hình: Bảng 2 cột "Sees / Cannot see" (slide đầu chương).
> "ZAP mạnh ở response thật: Header, cookie, CORS, trang lỗi. Ở việc gửi lại một request với danh tính khác. Và ở regression test: Chạy lại cùng các request sau mỗi lần sửa code. Nó không thấy những route nó không tới được, vì không đăng nhập hoặc không có tài liệu API. Nó không đánh giá được phân quyền, trừ khi bạn đưa cho nó một danh tính thứ hai và câu trả lời bạn mong đợi. Và khi app không chạy thì nó không thấy gì cả."

**3. [ANIM] Ý 1: Spider** (~25 s)
Hình: Spider đi theo link; trang React tạo link bằng JavaScript → AJAX spider.
Why: *ZAP chỉ test được những URL nó biết.*
> "Một: Spider tìm URL bằng cách đi theo các link. ZAP chỉ test được URL mà nó biết. Trang web của EShop là app React, tạo link bằng JavaScript, nên cần thêm AJAX spider."

**4. [ANIM] Ý 2: Passive và active** (~25 s)
> "Hai: Passive scan chỉ xem response, nên dùng ở đâu cũng an toàn. Active scan gửi payload tấn công, nên chỉ dùng trên app của chính bạn."

**5. [ANIM] Ý 3: Alert** (~20 s)
> "Ba: Một alert có rule id, mức rủi ro từ cao xuống thấp là High, Medium, Low và Informational, mã CWE, các URL bị ảnh hưởng và evidence. Luôn mở evidence ra xem: Đó là cách phân biệt alert thật với alert sai."

**6. [ANIM] Ý 4: Automation Framework** (~20 s)
> "Bốn: Plan của Automation Framework là một file YAML gồm các job, như request, script và báo cáo, mà ZAP chạy không cần cửa sổ. Đó là dạng lặp lại được của một bài test thủ công."

**7. [ANIM] Lỗi Hương phụ trách: A01 Broken Access Control** (~55 s)
Hình: 3 ô: BFLA (user gọi route admin), BOLA (đọc đơn của người khác), BOPLA (tự đặt `role`); mỗi ô một ví dụ EShop. Dưới cùng: CVE-2025-29927 (Next.js, header bỏ qua middleware phân quyền, CWE-285). Slide "A01: Ask of every route: Who may call it?"; dưới cùng thêm dòng "Dấu hiệu → cách tìm" (bảng của slide "What to look for: Each item has a sign").
Why: *Response trông bình thường; chỉ vì "ai đang hỏi" mà nó thành sai.*
> "Lỗi Hương phụ trách là A01, Broken Access Control: Server cho người gọi làm việc mà họ không được phép. Có ba dạng. BFLA: User thường gọi chức năng của admin. BOLA: Đọc đối tượng của người khác, như đơn hàng. BOPLA: Tự đặt một trường không được đặt, như role thành admin. Lỗi này vi phạm phân quyền, kéo theo bảo mật và toàn vẹn. Ngoài đời, CVE-2025-29927 của Next.js có cùng nguyên nhân gốc: Một header đặc biệt bỏ qua được middleware phân quyền. Response trông hoàn toàn bình thường; nó sai chỉ vì người đang hỏi là ai. Vì vậy scanner cần được cho biết ai được làm gì. Dấu hiệu để tìm: Một route không kiểm đăng nhập, role hay chủ sở hữu. Cách tìm: Liệt kê mọi route, rồi gọi lại từng route bằng một danh tính sai, với curl hoặc ZAP."

**8. [ANIM] Trên EShop** (~10 s)
> "Trên EShop, baseline scan không tìm ra lỗi nào trong 5 lỗi phân quyền. Một plan có checkpoint tìm ra cả 5. Tiếp theo: Cài ZAP."

### 3.2 `zap_02_setup`: Cài ZAP (2:30)

**Mục tiêu:** Có ZAP 2.17.0 bằng Docker và ZAP Desktop, nối được tới EShop đang chạy.
**Tóm tắt (mô tả YouTube):** Tải `ghcr.io/zaproxy/zaproxy:stable`, kiểm phiên bản 2.17.0, dùng `--network host` (hoặc `host.docker.internal`) để tới EShop, gắn một thư mục để lưu báo cáo, và mở ZAP Desktop với Manual Explore.

```mermaid
flowchart LR
  subgraph PC["Máy của bạn"]
    E["EShop trên localhost:3000 / :5173"]
    subgraph C["Container ZAP"]
      Z["zap-baseline.py"]
    end
    W["Thư mục hiện tại<br/>(báo cáo)"]
  end
  Z -->|"--network host"| E
  Z -->|"-v $PWD:/zap/wrk"| W
```

**1. [ANIM] Vì sao Docker** (~20 s)
Why: *Một image có sẵn mọi add-on dùng về sau, cùng một phiên bản cho cả nhóm.*
> "Nhóm dùng Docker image chính thức. Image đã có sẵn mọi add-on cần dùng về sau: Automation Framework, Requester, Fuzzer và scripting JavaScript. Ai cũng dùng cùng một phiên bản."

**2. [REC] Tải image** (~25 s, cắt đoạn chờ)
Hình: `docker pull ghcr.io/zaproxy/zaproxy:stable`.
> "Tải image bản stable. Image nặng khoảng 1,5 GB, nên lần tải đầu mất một lúc."

**3. [REC] Kiểm phiên bản** (~20 s)
Hình: `docker run --rm ghcr.io/zaproxy/zaproxy:stable zap.sh -cmd -version` → `2.17.0`.
> "Kiểm phiên bản. Output phải là 2.17.0, phiên bản dùng cho mọi kết quả bạn sẽ thấy."

**4. [REC] EShop đang chạy** (~25 s)
Hình: `curl -s localhost:3000/api/products | head -c 200`; trình duyệt mở `localhost:5173`.
Why: *DAST tấn công app đang chạy: Không có app thì không có gì để test.*
> "ZAP test app đang chạy, nên khởi động EShop trước. API trả lời ở cổng 3000, trang web ở cổng 5173."

**5. [ANIM] Container nhìn thấy EShop thế nào** (~30 s)
Hình: Diagram trên.
Why: *Trong container, localhost là chính container, không phải máy của bạn.*
> "Trong container, localhost là chính container đó. --network host cho ZAP tới được EShop trên máy bạn. Với Docker Desktop trên Windows hoặc macOS, dùng host.docker.internal thay thế. -v gắn thư mục hiện tại vào, để báo cáo được lưu xuống ổ đĩa của bạn."

**6. [REC] ZAP Desktop + Manual Explore** (~40 s)
Hình: Mở ZAP Desktop (Java 17+) → Quick Start → Manual Explore → URL `http://localhost:5173` → đăng nhập `test@eshop.com`, mở vài trang → tab **History** đầy request.
Why: *Thấy được mọi request thì mới biết request nào cần test về sau.*
> "Cho phần live demo, nhóm dùng thêm bản desktop, cần Java 17. Chọn Quick Start, Manual Explore, rồi mở EShop. Đăng nhập và bấm qua vài trang. Mọi request hiện ra trong tab History. Đây là những request nhóm sẽ gửi lại ở các video sau."

### 3.3 `zap_03_simple_demo`: Baseline scan và cách đọc báo cáo (3:30)

**Mục tiêu:** Chạy baseline scan cho web và API, đọc báo cáo, tách true positive với false positive, và thấy baseline bỏ sót gì.
**Tóm tắt (mô tả YouTube):** Baseline = spider + passive scan, không đăng nhập, khoảng một phút. Web: 45 URL, 9 WARN; API: 6 URL, 6 WARN; 0 FAIL. True positive được kiểm bằng `curl -I`; 3 trên 16 alert là false positive; cả 5 lỗi phân quyền đều bị bỏ sót.

```mermaid
flowchart LR
  S["Spider (+ AJAX spider -j)"] --> U["Các URL tìm được"]
  U --> P["Passive scan<br/>(chỉ đọc response)"]
  P --> R["Báo cáo: HTML / JSON / MD"]
  X["Đăng nhập, user khác,<br/>request POST/PUT"] -.->|"baseline không có"| P
```

**1. [ANIM] Baseline là gì** (~25 s)
Why: *Baseline an toàn và nhanh, nên là cái nhìn đầu tiên cho bất kỳ app nào.*
> "Baseline scan là spider cộng passive scan. Nó không gửi tấn công, không đăng nhập, và chạy khoảng một phút. Vì vậy đây là cái nhìn đầu tiên an toàn cho bất kỳ app nào."

**2. [REC] Baseline web** (~45 s, cắt đoạn chờ)
Hình: Lệnh baseline web (notes của slide "Three steps: Install, baseline, read"), dừng 3 s, chỉ `-j`, `-I`, `-r -J -w`.
> "Quét trang web. -j thêm AJAX spider cho app React. -I trả mã thoát 0 khi chỉ có cảnh báo. -r, -J và -w ghi báo cáo HTML, JSON và Markdown."

**3. [REC] Baseline API** (~30 s, cắt đoạn chờ)
Hình: Lệnh baseline API với `-t http://localhost:3000/api/products`.
Why: *Backend không có trang ở `/`, nên đích quét phải là một route API thật.*
> "Rồi tới API. Backend không có trang ở địa chỉ gốc, nên nhóm cho ZAP quét một route thật, api/products."

**4. [REC] Đọc báo cáo** (~45 s)
Hình: Mở `zap_baseline_web.html`: phần Summary, một alert Medium (CSP), mở phần Evidence.
> "Mở báo cáo HTML. Trang web: 45 URL, 9 cảnh báo, 0 lỗi, 58 kiểm tra đạt. API: 6 URL, 6 cảnh báo. Mức rủi ro cao nhất là Medium: Không có content security policy, không có header chống clickjacking, CORS mở cho mọi nguồn. Mỗi alert có evidence đi kèm."

**5. [REC] Xác nhận true positive** (~30 s)
Hình: `curl -I http://localhost:3000/api/products` → `Access-Control-Allow-Origin: *`, `X-Powered-By: Express`.
Why: *Tự kiểm evidence trước khi báo lỗi.*
> "Tự kiểm evidence. Một request bằng curl -I cho thấy header: CORS cho phép mọi nguồn, và X-Powered-By để lộ Express. Các alert này là thật."

**6. [REC] False positive** (~30 s)
Hình: Alert có `?token=` trong WebSocket hot-reload của Vite; alert "suspicious comments" trỏ vào `node_modules`.
> "Ba trên mười sáu alert là false positive. Token trên URL là của socket hot-reload khi phát triển của Vite, không phải token đăng nhập của EShop. Comment và timestamp đáng ngờ nằm trong thư viện bên thứ ba."

**7. [ANIM] Thứ baseline bỏ sót** (~25 s)
Hình: Danh sách URL spider tìm được trên API: `/`, `/api`, `/api/products`; 5 lỗi A01 với dấu ✗.
> "Và phần quan trọng: Cả 5 lỗi phân quyền đều bị bỏ sót. Spider trên API chỉ tới được 3 URL. Baseline không bao giờ đăng nhập và không bao giờ hỏi 'user này có được phép không?'. Video sau dạy ZAP hỏi câu đó."

### 3.4 `zap_04_complex_demo`: Checkpoint, custom rule, trước và sau bản sửa (4:30)

**Mục tiêu:** Phát hiện lỗi A01 bằng tay, biến thành plan Automation Framework có checkpoint, chạy trước và sau bản sửa.
**Tóm tắt (mô tả YouTube):** Gửi lại một request bằng token của user thường (200 thay vì 403), rồi biến nó thành plan Automation Framework, trong đó mỗi request ghi câu trả lời an toàn. `run_a01.sh` tìm ra cả 5 lỗi; sau `fix_a01.patch` mọi checkpoint đều đạt.

```mermaid
flowchart LR
  Q["Request + danh tính<br/>(token user, không token)"] --> Z["ZAP gửi đi"]
  Z --> A["Mã thực tế<br/>vd 200"]
  X["Mã an toàn mong đợi<br/>vd 403"] --> C{"Bằng nhau?"}
  A --> C
  C -->|"không"| F["Finding:<br/>Expected 403 Received 200"]
  C -->|"có"| OK["Đạt"]
```

**1. [REC] Phát hiện bằng tay trong ZAP Desktop** (~50 s)
Hình: History → request `GET /api/admin/users` của admin → Open in Requester → đổi header sang token của `test` → Send → `200` + danh sách user.
Why: *Chỉ đổi danh tính thì tách riêng được bước kiểm tra phân quyền.*
> "Làm bằng tay trước. Trong History, lấy một request của admin, danh sách user, và mở trong Requester. Chỉ đổi một thứ: Token, giờ là của user thường. Gửi. Server trả 200 kèm toàn bộ user. Một user thường đáng lẽ phải nhận 403."

**2. [ANIM] Ý tưởng checkpoint** (~30 s)
Hình: Diagram trên.
Why: *ZAP không biết luật của bạn, nên mỗi request phải mang theo câu trả lời mà server an toàn phải đưa ra.*
> "ZAP không biết ai được làm gì, nên mình phải nói cho nó. Mỗi request mang theo câu trả lời mà một server an toàn phải đưa ra. Nếu mã thực tế khác, chỗ khác đó chính là finding. Cái này gọi là checkpoint."

**3. [REC] Đọc plan** (~40 s)
Hình: Mở `scripts/zap/a01_access_control.yaml`, request STT1: `url`, `headers`, `responseCode: 403`.
> "Đây là plan. Request một: Danh sách user của admin, dùng token của user thường, mã mong đợi 403. Plan có 7 request như vậy, mỗi lỗi một hoặc vài request."

**4. [REC] Chạy `run_a01.sh`** (~45 s)
Hình: Backend đang chạy; `scripts/zap/run_a01.sh eshop-sut /tmp/zap_rec` (thư mục tạm để không ghi đè `scripts/zap/out/`); dừng ở "Orders placed from ...".
Why: *Reseed thì mỗi lần chạy có cùng id đơn hàng, nên kết quả lặp lại được.*
> "Một lệnh chạy hết. Script reseed database, đăng nhập bằng admin và user test, đặt các đơn hàng test, chạy ZAP, rồi reseed lại. Reseed nghĩa là mỗi lần chạy có cùng id, nên kết quả lặp lại được."

**5. [REC] Đọc kết quả** (~45 s)
Hình: Khối `Automation plan warnings:`, các dòng `Expected : 403 Received : 200`, `Expected : 401 Received : 200`, `Expected : 400 Received : 200`, dòng `role = admin`.
> "Đọc các cảnh báo. Danh sách của admin với token user: Mong đợi 403, nhận 200. Tạo sản phẩm không có token: Mong đợi 401, nhận 200. Tự đặt role cho mình: Mong đợi 400, nhận 200, và sau đó role của user test đúng là admin thật."

**6. [REC] Custom passive rule** (~40 s)
Hình: Mở `scripts/zap/password_in_response.js`; mở `zap_a01_report.html`, alert **High** "Password field exposed..." trên `GET /api/users/me`.
Why: *Mã trạng thái không cho thấy một trường bị lộ; passive rule đọc nội dung response.*
> "Mã trạng thái không cho thấy được một trường bị lộ, nên nhóm thêm một passive rule viết bằng JavaScript. Nó báo alert High khi response JSON có khóa password. Rule bắn ở endpoint profile: EShop trả về cả cột password."

**7. [REC] Sau bản sửa** (~50 s)
Hình: `git apply scripts/zap/fix_a01.patch` trong `eshop-sut`, khởi động lại backend, chạy lại `run_a01.sh` → `Automation plan succeeded!`, `0 checkpoint mismatches`, `role = user`; `git apply -R` để trả lại.
Why: *Cùng một plan vừa chứng minh bản sửa, vừa giữ lại làm regression test.*
> "Giờ áp bản sửa và khởi động lại backend. Chạy lại đúng plan đó: Automation plan succeeded, 0 chỗ lệch, và role vẫn là user. Cùng một plan vừa chứng minh bản sửa, vừa ở lại làm regression test. Cuối cùng, trả patch lại để EShop còn lỗi cho demo sau."

**8. [ANIM] Bảng trước / sau** (~20 s)
Hình: Bảng trước / sau (slide "PoC: Before the fix, ZAP shows all 5 bugs" và "After the fix: Same command, no mismatch").
> "Trước bản sửa: 5 lỗi. Sau: Mọi checkpoint đều đạt. Tiếp theo: Cấp dữ liệu cho plan từ file CSV."

### 3.5 `zap_05_data_driven`: Record & Playback, CSV, checkpoint (3:00)

**Mục tiêu:** Làm 3 phần môn yêu cầu với ZAP; thêm ca kiểm thử bằng một dòng CSV.
**Tóm tắt (mô tả YouTube):** Job `requestor` gửi lại 7 request đã ghi; job thứ hai sinh từ `a01_bola_orders.csv`, mỗi dòng một `GET /api/orders/{id}` kèm mã mong đợi; trước bản sửa `10 rows, 4 checkpoint mismatches`, sau là `0`. Fuzzer cho cùng kiểu kết quả nhưng không kiểm được mã mong đợi.

```mermaid
flowchart LR
  CSV["a01_bola_orders.csv<br/>order_id, placed_by, expected_code"] --> G["run_a01.sh<br/>mỗi dòng một request"]
  T["Mẫu request<br/>GET /api/orders/{id}<br/>token user"] --> G
  G --> Z["Job requestor của ZAP"]
  Z --> S["Tổng kết:<br/>10 dòng, N chỗ lệch"]
```

**1. [ANIM] 3 phần với ZAP** (~25 s)
Hình: Cột OWASP ZAP của slide chung "Record & Playback, Data-driven, Checkpoints".
> "Ba phần môn học yêu cầu. Record and playback: Job requestor gửi lại 7 request đã ghi. Data-driven: Job thứ hai được tạo từ một file CSV. Checkpoints: Mỗi request có một mã trạng thái mong đợi."

**2. [REC] Đọc CSV** (~40 s)
Hình: Mở `scripts/zap/a01_bola_orders.csv`, chỉ từng nhóm dòng.
Why: *Đơn của chính user test phải trả 200: Điều đó chứng minh token hoạt động, nên 404 ở chỗ khác nghĩa là "bị từ chối", không phải "hỏng".*
> "Mỗi dòng là một id đơn hàng, ai đặt đơn đó, và mã mong đợi khi user test hỏi. Đơn của admin phải trông như không tồn tại: 404. Đơn của chính user test phải trả 200; điều này chứng minh token hoạt động. Id 7 đến 10 chưa bao giờ được tạo."

**3. [REC] Từ CSV thành request** (~30 s)
Hình: `run_a01.sh`, đoạn Python thay `# @BOLA_ROWS@` bằng một request mỗi dòng.
> "Script biến mỗi dòng thành một request từ cùng một mẫu. Bản thân plan không bao giờ thay đổi."

**4. [REC] Kết quả trước và sau** (~35 s)
Hình: Output trước: các dòng `orders/1, 3, 4, 6 ... Expected : 404 Received : 200`, dòng `--- data-driven BOLA: 10 rows, 4 checkpoint mismatches`; output sau: `10 rows, 0 checkpoint mismatches`.
> "Trước bản sửa: 10 dòng, 4 chỗ lệch. User test đọc được cả 4 đơn của admin. Sau bản sửa: 10 dòng, 0 chỗ lệch."

**5. [REC] Thêm một ca** (~25 s)
Hình: Thêm dòng `11,none,404` vào CSV, chạy lại, dòng tổng thành `11 rows`. Sau đó xóa dòng.
Why: *Thêm một ca test chỉ nên tốn một dòng, không phải viết code mới.*
> "Muốn thêm ca thì thêm một dòng. Đơn số 11, chưa từng được tạo, mong đợi 404. Chạy lại: 11 dòng. Plan không đổi gì."

**6. [REC] Fuzzer (tùy chọn)** (~25 s)
Hình: ZAP Desktop, Fuzzer trên `GET /api/orders/{id}`, payload 1–10; cột Code 200/404.
> "Fuzzer trong bản desktop cho thấy cùng kiểu 200 và 404. Nhưng nó không có checkpoint mã mong đợi và không chạy headless được, nên nhóm dùng plan để test, còn Fuzzer chỉ để khám phá."

### 3.6 `zap_06_failure_modes`: Khi ZAP dẫn sai (3:00)

**Mục tiêu:** Nhận ra 3 kiểu ZAP dẫn sai và cách phòng.
**Tóm tắt (mô tả YouTube):** Baseline sạch nhưng app vẫn mở (0 alert phân quyền, 5 lỗi khai thác được). Baseline không bao giờ tới luồng nghiệp vụ (chỉ gửi GET, không đăng nhập, chưa từng thử checkout hay coupon). Plan có checkpoint vẫn có thể không kiểm gì (ZAP không thay `${USER_TOKEN}` trong header); phòng bằng positive control.

**1. [ANIM + REC] Baseline sạch, app vẫn mở** (~45 s)
Hình: Cột trái của slide "When ZAP results can mislead"; chia đôi màn hình: báo cáo baseline (0 alert phân quyền) | output `run_a01.sh` (5 lỗi).
Why: *"Không có alert" chỉ có nghĩa là "không có gì mà lần quét này thấy được".*
> "Cái bẫy thứ nhất: Baseline sạch. 0 alert phân quyền, nhưng cả 5 lỗi đều khai thác được. Spider không bao giờ tới được route admin, đơn hàng hay profile, và passive scan không so được những gì các user khác nhau được phép làm. Không có alert không bao giờ có nghĩa là an toàn. Cách phòng: Checkpoint với một danh tính thứ hai."

**2. [ANIM] Không bao giờ tới luồng nghiệp vụ** (~35 s)
Hình: Cột giữa của slide: Danh sách request baseline đã gửi (chỉ GET, không token); bên cạnh luồng checkout và coupon bị gạch chéo.
Why: *Scanner chỉ test được những request mà nó thật sự gửi.*
> "Cái bẫy thứ hai: Baseline không bao giờ tới được luồng nghiệp vụ. Nó chỉ gửi request GET và không đăng nhập, nên chưa từng thử thanh toán hay áp mã giảm giá. Lỗi tổng tiền do client gửi và bốn lỗi coupon vẫn là thật. Cách phòng: Đặt yêu cầu nghiệp vụ cạnh code, rồi tự gửi các request của luồng đó."

**3. [ANIM] Plan không test gì** (~45 s)
Hình: Cột phải của slide: Header gửi đi là chữ `Bearer ${USER_TOKEN}` nguyên văn → mọi request 403 → "pass" màu xanh giả.
> "Cái bẫy thứ ba: Một plan không test gì cả. Lần chạy đầu, mọi request có đăng nhập đều nhận 403, nên bước kiểm tra admin trông như đạt. Nhưng ZAP không thay biến bên trong header. Nó gửi nguyên văn chữ dollar USER_TOKEN, nên server từ chối mọi request vì một lý do sai."

**4. [REC] Cách phòng** (~35 s)
Hình: `run_a01.sh` dòng comment "ZAP does not expand ${VAR} inside request headers..."; trong plan, positive control `GET /api/users/me` → 200.
Why: *Positive control phải đạt trong cùng lần chạy; nếu nó trượt thì cả lần chạy không dùng được.*
> "Cách phòng: Script điền giá trị thật vào một bản sao tạm của plan. Và một positive control, profile của chính user, phải trả 200 trong cùng lần chạy. Nếu positive control trượt, không kết quả nào khác đáng tin."

**5. [ANIM] Giới hạn còn lại** (~25 s)
> "Thêm hai giới hạn. Checkpoint chỉ so mã trạng thái: Một response 403 mà vẫn ghi dữ liệu thì vẫn đạt, nên nhóm đọc lại role để kiểm. Và rule password chỉ khớp với khóa tên là 'password'."

---

## 4. Theo dõi

**Clip:** Phần demo chính của cả 3 tool **đã quay** từ Lần 2 (23/10/2026, 28 file: An 8, Hương 15, Ngọc 5) và dùng lại được ngay cho các video mới; cột "Clip Lần 2 dùng lại" ghi clip nào dùng cho cảnh nào.
**Quay bổ sung:** Mỗi người có thể quay lại phần của mình **chậm hơn, có chú thích từng bước** và bổ sung sau, không chặn việc dựng; cột "Quay bổ sung" ghi các cảnh mới của kịch bản này mà clip Lần 2 chưa có. Gửi Hương như Lần 2, đặt tên theo mục 0.3. Playlist và link video do các thành viên tạo và cập nhật vào `demo/demo-videos.md` sau khi quay xong.

| Video | Người quay | Cảnh `[REC]` | Clip Lần 2 dùng lại | Quay bổ sung | Lời đọc duyệt bởi | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- |
| `theory_01` | Ngọc | 0 (toàn animation) |  |  | Ngọc | Animation, không cần quay |
| `semgrep_00` | An | 0 (toàn animation) |  |  | An | Animation, không cần quay |
| `semgrep_01` | An | 0 (toàn animation) |  |  | An | Animation, không cần quay |
| `semgrep_02` | An | s2, s3 | `an_a01` (s2) | s3 | An | Đã quay (Lần 2) |
| `semgrep_03` | An | s1–s3 | `an_a02` |  | An | Đã quay (Lần 2) |
| `semgrep_04` | An | s1–s4, s6 | `an_a03` (s4), `an_a07`, `an_a08` (s6) | s1–s3 | An | Đã quay (Lần 2) |
| `semgrep_05` | An | s2–s4 | `an_a04`, `an_a05`, `an_a06` |  | An | Đã quay (Lần 2) |
| `semgrep_06` | An | s3 | `an_a03` (s1) | s3 | An | Đã quay (Lần 2) |
| `zap_00` | Hương | 0 (toàn animation) |  |  | Hương | Animation, không cần quay |
| `zap_01` | Hương | 0 (toàn animation) |  |  | Hương | Animation, không cần quay |
| `zap_02` | Hương | s2–s4, s6 | `huong_d01` (s2, s3, s6) | s4 | Hương | Đã quay (Lần 2) |
| `zap_03` | Hương | s2–s6 | `huong_d02` (s3, s4, s6) | s2, s5 | Hương | Đã quay (Lần 2) |
| `zap_04` | Hương | s1, s3–s7 | `huong_d03`, `huong_d04` (s1), `huong_d05` (s3–s5), `huong_d07` (s6), `huong_d08` (s7) |  | Hương | Đã quay (Lần 2) |
| `zap_05` | Hương | s2–s6 | `huong_d06` (s2–s4, s6), `huong_d08` (s4 sau) | s5 | Hương | Đã quay (Lần 2) |
| `zap_06` | Hương | s1, s4 | `huong_d02` + `huong_d05` (s1) | s4 | Hương | Đã quay (Lần 2) |
| `ai_00` | Ngọc | 0 (toàn animation) |  |  | Ngọc | Animation, không cần quay |
| `ai_01` | Ngọc | 0 (toàn animation) |  |  | Ngọc | Animation, không cần quay |
| `ai_02` | Ngọc | s1–s3 | `ngoc_n01` (s1), `ngoc_n02` (s3) | s2 | Ngọc | Đã quay (Lần 2) |
| `ai_03` | Ngọc | s1–s4 | `ngoc_n02` |  | Ngọc | Đã quay (Lần 2) |
| `ai_04` | Ngọc | s2–s4, s6 | `ngoc_n04` (s6) | s2–s4 | Ngọc | Đã quay (Lần 2) |
| `ai_05` | Ngọc | s2–s4 | `ngoc_n05` (s3), `ngoc_n03` (s4) | s2 | Ngọc | Đã quay (Lần 2) |
| `ai_06` | Ngọc | s3 |  | s3 | Ngọc | Đã quay (Lần 2) |

## 5. Còn mở ⏳

1. **Clip:** Đã có clip Lần 2 cho phần demo chính của cả 3 tool (mục 4), nên Hương dựng được ngay từ T7 14/11. Các cảnh ở cột "Quay bổ sung" và bản quay lại chậm hơn có chú thích: Mỗi người gửi khi xong, Hương thay vào video; cảnh nào chưa có thì tạm dùng animation cùng lời đọc.
2. **Slide video chung (Ngọc, cần nhóm chốt):** Deck 13/11 chỉ có một slide video cuối deck, đang ghi 4 video ("Install Semgrep and OWASP ZAP", "Semgrep on EShop", "OWASP ZAP on EShop", "AI on EShop"), trong khi kịch bản này có 22 video riêng theo quyết định họp 3/11 (mỗi demo một video, có video cài đặt riêng). Đề xuất: Slide giữ 4 nhóm nhưng mỗi nhóm trỏ tới các video tương ứng trong playlist (nhóm 1 = `semgrep_02`, `zap_02`; nhóm 2–4 = các video còn lại của từng tool, cộng `theory_01`), kèm QR của playlist.
3. **Prompt template:** Slide ghi 4 prompt A–D, nhưng `scripts/ai_prompt_template.md` đã có thêm Prompt E (review log A09, 6/11). Ngọc quyết định có nhắc Prompt E trong `ai_01` không.
4. **Con số khi quay lại:** Mọi con số trong lời đọc lấy từ slide (lần chạy 16/10–6/11). Nếu lần quay mới ra số khác, ghi số thật vào clip mô tả để sửa lời đọc trước khi sinh giọng.
5. **Bản Moodle `Demo_Screencast.mp4` (5–8 phút, ≤ 100 MB):** Ghép từ các video `03_simple_demo` và `04_complex_demo` sau khi dựng xong; không cần kịch bản riêng.
6. **Dịch lời đọc sang tiếng Anh:** Sau khi cả nhóm duyệt bản tiếng Việt, dịch lời đọc và chữ "Why" sang tiếng Anh (bám bản nháp tiếng Anh ở commit `8f4dbb5`), rồi mới sinh giọng TTS.
7. **Kịch bản thuyết trình (Ngọc):** Cột "Thao tác" và "Dự phòng" của phần demo trong `slides/Kich_ban_thuyet_trinh.md` có thể trỏ thẳng về ô "Live demo trên lớp" của từng người trong file này, để hai file không lệch nhau. An, Ngọc kiểm lại ô của mình (cảnh nào chạy live, điều cần nhớ) trước T7 14/11.
8. **Checkpoint của Semgrep (An, Ngọc chốt):** Ba nguồn đang ghi ba cách khác nhau. Kịch bản (`semgrep_05`): Data-driven = `semgrep --test`, Checkpoint = mã thoát `--error`. Slide chung "Record & Playback, Data-driven, Checkpoints" (bản thử): Data-driven = file test có nhãn, Checkpoint = `semgrep --test` (2/2, 1/1). User_Guide §4.1: Checkpoint = bước `check` PASS/FAIL của `scripts/poc_injection.py`. Chốt một cách rồi sửa cả kịch bản, slide và User_Guide cho khớp.

## 6. Khai báo (AI Usage Declaration + `demo/demo-videos.md`)

- Clip demo: Quay màn hình thật trên EShop local, mỗi người quay video của tool mình.
- Thuyết minh: Giọng TTS Edge `en-US-AndrewNeural`; lời thuyết minh do Claude soạn từ chương slide và clip (bản tiếng Việt để duyệt, bản tiếng Anh để sinh giọng), người phụ trách từng video duyệt.
- Animation: Code Remotion do Claude Code viết (dựa trên fit-video-template của Cuong IT), Hương điều khiển và duyệt.
