# Kịch bản quay video demo — Group05 · T09 Security Testing (DAST/SAST)

**Người điều phối video:** Hồ Thùy Hương (23120046) · **Cập nhật:** 23/10/2026
**Căn cứ:** `docs/de-bai/FITHCMUS-SoftwareTesting-SeminarRequirements.md` (mục nội dung + trình bày), đề T09 (Live demo, Deliverables), `docs/Group05_Tool_Survey_Proposal.md` (3 công cụ đã chốt), `admin/Phan_cong.md`.

## 1. Video cần thể hiện gì

| Yêu cầu | Nguồn | Phần nào trong video đáp ứng |
| --- | --- | --- |
| Demo ít nhất 2–3 công cụ | Đề chung | Semgrep CE (An) · OWASP ZAP (Hương) · Claude (Ngọc) |
| Mỗi công cụ ≥ 3 kịch bản: cài đặt / chức năng cơ bản / luồng phức tạp | Đề chung | Mục 4, cột "Kịch bản" |
| Record & Playback · Data-driven · Checkpoints | Đề chung | Có cho cả Semgrep và ZAP (mục 4) |
| Chỉ ra điểm yếu của công cụ | Đề chung + T09 (Failure Modes) | a02, d02, n03 + cảnh tổng kết |
| Demo áp dụng AI, tổng quát hóa, tái sử dụng | Đề chung + T09 (rule of pairing) | Phần Claude: cùng một prompt template dùng cho output Semgrep **và** ZAP |
| ≥ 2 PoC (SQLi + XSS), so fix AI vs fix thật | Đề T09 | a07, a08 (An) + n04 (Ngọc) |
| 5–8 phút, nền trắng chữ đen, có thuyết minh | T09 Deliverables + đề chung | Toàn video; thuyết minh EN bằng TTS |

**Thông điệp xuyên suốt:** Mỗi công cụ thấy được một phần lỗi và bỏ sót phần khác. SAST đọc code, DAST đánh vào ứng dụng đang chạy, AI giúp phân loại và đề xuất sửa nhưng phải được kiểm chứng bằng lần chạy thật.

## 2. Cấu trúc video và thời lượng (sau khi dựng)

| # | Đoạn | Loại | Ai cung cấp nội dung | Thời lượng |
| --- | --- | --- | --- | --- |
| 1 | Mở đầu: EShop, 6 nguyên lý bảo mật, SAST vs DAST vs AI | Animation | Ngọc (ý chính), Hương dựng | ~40s |
| 2 | Semgrep CE — SAST (A05, A10) | Animation + clip | An | ~2 phút |
| 3 | OWASP ZAP — DAST (A01) | Animation + clip | Hương | ~2–2,5 phút |
| 4 | Claude — AI triage, fix AI vs fix thật | Animation + clip | Ngọc | ~1,5–2 phút |
| 5 | Tổng kết: ai tìm ra gì, failure modes | Animation | Cả nhóm (từ User_Guide §5) | ~30s |
| | **Tổng** | | | **~7 phút** |

Clip thô được quay dài hơn; khi dựng sẽ cắt và tăng tốc đoạn chờ.

## 3. Chuẩn quay chung (bắt buộc cho mọi clip)

- **OBS** (hoặc công cụ tương đương): 1920×1080, 30 fps, MP4, **tắt mic** (thuyết minh sẽ lồng bằng TTS).
- **Nền sáng, chữ to:** terminal theme sáng, font ≥ 20; trình duyệt zoom 125%; editor theme sáng.
- **Chỉ quay trên EShop local** (`localhost`), dữ liệu seed; reseed DB trước mỗi lần quay (`node database.js`).
- **Không để lộ token / khóa** trên màn hình: gán vào biến, không in ra.
- **Thao tác chậm, dừng ~2 giây ở kết quả** để có chỗ cho thuyết minh và phụ đề.
- **Tên file:** `<tiền tố>_<id>.mp4` theo bảng mục 4 (`an_`, `huong_`, `ngoc_`). Gửi kèm **1–2 dòng mô tả** clip cho thấy gì (kết quả, con số) để viết lời thuyết minh đúng.
- **Không dựng cảnh giả:** mọi thao tác công cụ phải là màn hình thật; phần khái niệm mới làm animation.

## 4. Kịch bản từng thành viên

### 4.1 An — Semgrep CE (SAST) · A05 Injection, A10

| Clip | Kịch bản | Quay gì | Mục đích | Clip phải thấy rõ |
| --- | --- | --- | --- | --- |
| `an_a01_install` | Cài đặt | Chạy Semgrep qua Docker, in phiên bản | Kịch bản cài đặt | Phiên bản Semgrep |
| `an_a02_scan_owasp` | Cơ bản | Quét EShop bằng `p/owasp-top-ten`, xem danh sách finding | Chức năng cơ bản + **điểm yếu**: ruleset mặc định bỏ sót SQLi/XSS (triage W04 ghi FN) | Số finding; không có finding SQLi/XSS |
| `an_a03_more_rules` | Phức tạp | Quét thêm ruleset bắt được SQLi (theo triage mở rộng W05: `p/expressjs`) hoặc custom rule | Cho thấy chọn ruleset / viết rule quyết định kết quả | Finding SQLi tại `server.js:144` |
| `an_a04_replay` | Record & Playback | Chạy lại đúng cấu hình đã lưu (file rule / lệnh), kết quả lặp lại | Record & Playback cho SAST | Hai lần chạy cho cùng kết quả |
| `an_a05_rule_test` | Data-driven | `semgrep --test` với file mẫu có chú thích `ruleid:` / `ok:` | Data-driven: rule chạy trên bộ ca mẫu | Kết quả test pass |
| `an_a06_error_gate` | Checkpoints | `semgrep --error`, xem exit code | Checkpoint chặn build khi có finding | Exit code khác 0 |
| `an_a07_poc_sqli` | PoC + fix | PoC SQLi đã viết trong User_Guide §4.5.1, trước và sau bản sửa | PoC #1 + fix thật | Hành vi trước / sau sửa |
| `an_a08_poc_xss` | PoC + fix | PoC XSS đã viết trong §4.5.1, trước và sau bản sửa | PoC #2 + fix thật | Hành vi trước / sau sửa |

**Cần xong trước khi quay:** custom rule (§4.2), PoC SQLi + XSS và bản sửa (§4.5.1). Hiện các mục này còn `TODO(An)`.
**Ý lý thuyết An cần gửi (3–4 ý):** SAST là gì, Semgrep hoạt động theo pattern/taint, A05 + A10 trên EShop.

### 4.2 Hương — OWASP ZAP (DAST) · A01 Broken Access Control

| Clip | Kịch bản | Quay gì | Mục đích | Clip phải thấy rõ |
| --- | --- | --- | --- | --- |
| `huong_d01_install` | Cài đặt | `docker pull` ZAP, `zap.sh -cmd -version`, mở ZAP Desktop | Kịch bản cài đặt | `2.17.0`, cửa sổ ZAP |
| `huong_d02_baseline` | Cơ bản | Baseline scan API (§3.2), mở báo cáo HTML | Chức năng cơ bản + **điểm yếu**: "an toàn giả" | Alert Medium (CORS, CSP), không có alert phân quyền |
| `huong_d03_manual` | — | Gọi API admin bằng token user (curl) | Cách detect thủ công (note thầy 16/10) | `200` thay vì `403` |
| `huong_d04_record_replay` | Record & Playback | Manual Explore → History → Requester, đổi sang token user, gửi lại | Record & Playback · BFLA | Request được ghi lại; phát lại vẫn `200` |
| `huong_d05_checkpoints` | Phức tạp · Checkpoints | Mở plan (`responseCode`), chạy `run_a01.sh` | Checkpoints · STT 1–4 | `Expected : 403 Received : 200`, `role = admin` |
| `huong_d06_data_driven` | Data-driven | Mở `a01_bola_orders.csv`, dòng tổng kết; (tùy chọn) Fuzzer id 1…10 | Data-driven · BOLA | `10 rows, 4 checkpoint mismatches` |
| `huong_d07_custom_rule` | Phức tạp | `password_in_response.js` + alert trong báo cáo | Rule tự viết (DAST) · BOPLA | Alert High "Password field exposed…" |
| `huong_d08_fix_after` | PoC + fix | Áp `fix_a01.patch`, chạy lại, trả patch | Xác nhận fix trước/sau | `Automation plan succeeded!`, `0 checkpoint mismatches`, `role = user` |

**Lưu ý:** d05 ghi output ra thư mục tạm (`scripts/zap/run_a01.sh eshop-sut /tmp/zap_rec`) để không ghi đè `scripts/zap/out/`. Trước phần Fuzzer của d06, đặt vài đơn hàng bằng 2 tài khoản (không cần quay).
**Khác proposal:** Record & Playback / Data-driven / Checkpoints làm bằng Automation Framework (requestor, CSV, `responseCode`) thay cho Zest script / payload Fuzzer, vì A01 cần so sánh theo danh tính người dùng. Thuyết minh sẽ nêu lý do này.

### 4.3 Ngọc — Claude (AI)

| Clip | Kịch bản | Quay gì | Mục đích | Clip phải thấy rõ |
| --- | --- | --- | --- | --- |
| `ngoc_n01_template` | Cài đặt / chuẩn bị | Mở `scripts/ai_prompt_template.md`, các Prompt A–D | Giới thiệu template dùng chung | Cấu trúc template |
| `ngoc_n02_triage` | Cơ bản | Chạy `build_semgrep_input.py`, gửi Prompt A cho Claude với 13 finding | AI triage output Semgrep | Nhãn real / FP / need more info của Claude |
| `ngoc_n03_compare` | Phức tạp + **điểm yếu** | Bảng `comparison_6_runs.md` (6 cách chạy, nhãn tham chiếu) | So sánh agent; AI cần đủ ngữ cảnh (F3 ra NMI ở 4/6 cách) | Dòng đồng thuận 11/11 và 10/11 |
| `ngoc_n04_ai_fix` | PoC + fix | Prompt C trên PoC SQLi/XSS của An, đặt cạnh fix thật | Fix AI vs fix thật (bắt buộc T09) | Hai bản fix và điểm khác nhau |
| `ngoc_n05_zap_input` | Tổng quát hóa | Cùng Prompt A cho output ZAP (`scripts/zap/out/before/zap_a01_report.json`) | Template tái sử dụng cho cả SAST và DAST | Claude phân loại alert ZAP |

**Phụ thuộc:** n04 cần PoC + fix của An. n05 là tùy chọn nhưng nên có vì đề yêu cầu "tổng quát hóa, tái sử dụng".
**Ý lý thuyết Ngọc cần gửi:** đoạn mở đầu (6 nguyên lý, SAST vs DAST vs IAST/SCA) và 3–4 ý về AI triage.

#### Ý lý thuyết và clip Ngọc đã gửi (23/10/2026)

Nguyễn Thị Ánh Ngọc (23120061) gửi Hương. Trước đây nằm ở file riêng `demo/Ngoc_ly_thuyet_va_clip.md`; gộp vào đây ngày 13/11/2026 để phần của mọi thành viên nằm chung một file. Lời thuyết minh viết bằng tiếng Anh (thuyết minh video bắt buộc tiếng Anh). Mọi con số lấy từ file trong repo, có ghi nguồn để Hương kiểm.

**1. Cảnh t00: Mở đầu (~40 s)**

- **Security testing** is non-functional testing that uncovers vulnerabilities, threats and risks in an application. Its goal: **find the bug before an attacker does.**
- **Six security principles** (lecture S11.1), each broken somewhere in EShop:
  - **Confidentiality:** Any order can be read without login.
  - **Integrity:** Checkout trusts the total sent by the client.
  - **Authentication:** The JWT signing key is hardcoded, so anyone who reads the code can forge a login.
  - **Authorization:** Admin routes never check the user's role.
  - **Availability:** According to the code, two wrong passwords already lock an account for three minutes, so anyone who knows an email can keep that user locked out.
  - **Non-repudiation:** The application code logs no security events.
- **SAST** reads source code at rest (Semgrep). **DAST** attacks the running application (OWASP ZAP). **IAST** combines both; **SCA** checks third-party dependencies. **AI** helps triage findings and suggest fixes, but every claim is checked by a real run.

Nguồn: `report/User_Guide.md` §1.2, §1.3.

**2. Cảnh t30: AI triage (~30–40 s)**

- **One prompt template, reused** for SAST output (Semgrep JSON) and DAST output (ZAP JSON). Each finding gets REAL, FALSE POSITIVE or NEED MORE INFO, with a reason that quotes the code.
- Before scoring the AI, we built **reference labels** with the warning categories of NIST SP 500-297, and a team member reviewed all 13.
- **Six setups** (Claude, Claude with a Trail of Bits skill, ChatGPT Plus and Free, Gemini Plus and Pro): **no opposite conclusion** on the 11 findings with a clear answer. Where they differed: "need more info" caused by missing code, overconfident wording, and wrong OWASP/CWE codes.
- **Business logic:** Given the coupon requirement, Claude found **four coupon-rule violations in about 40 seconds** that Semgrep and the ZAP baseline missed. We confirmed three of them (#39 to #41) with real requests and #42 by reading the code.

Nguồn: `scripts/ai_triage/comparison_6_runs.md`, `scripts/ai_triage/reference_labels.md`, `scripts/ai_triage/promptD_fr09_claude_output.md`, `report/User_Guide.md` §4.4.


**3. Clip AI (đoạn 4 của video)**

**Thư mục Google Drive (Anyone with the link: Viewer):** https://drive.google.com/drive/folders/18srbOq_u5kHd8PgMMU6_w4IFjl7175M6?usp=drive_link

| Clip | Kịch bản | Mô tả (clip cho thấy gì) |
| --- | --- | --- |
| `ngoc_n01_template.mp4` | Chuẩn bị: Template dùng chung | Mở `scripts/ai_prompt_template.md`: 4 prompt A (triage), B (PoC), C (fix), D (business logic), mỗi prompt có một dòng tóm tắt tiếng Việt; dùng chung cho cả nhóm, cho cả output SAST và DAST. |
| `ngoc_n02_triage.mp4` | Cơ bản: Claude phân loại 13 finding Semgrep | Script gộp 13 file JSON của Semgrep thành 13 finding kèm code thật; Claude (Opus 5.5, phiên mới) gán nhãn REAL / FALSE POSITIVE / NEED MORE INFO, khớp nhãn tham chiếu 11/11; F3 (CSRF) và F8 (`token == null`) ra FALSE POSITIVE, F10 (SQLi) ra REAL. |
| `ngoc_n03_compare.mp4` | Phức tạp + điểm yếu: So sánh 6 cách chạy | Bảng so 6 cách chạy (Claude, Claude + skill Trail of Bits, ChatGPT Plus/Free, Gemini Plus/Pro) với nhãn tham chiếu: 11/11 và 10/11, 0 kết luận ngược; điểm yếu: F3 có 4/6 cách trả NEED MORE INFO vì thiếu code, và mã OWASP/CWE ghép sai 1 đến 9 dòng. |
| `ngoc_n04_ai_fix.mp4` | PoC + fix: Fix AI vs fix thật (SQLi) | Prompt C cho lỗi SQLi `server.js:144`; Claude (Opus 4.8, **có đọc ngữ cảnh repo**, không chạy độc lập) đề xuất tham số hóa `LIKE ?` và bỏ lộ lỗi SQL, giống hướng sửa thật của An; khác biệt: bản AI không ghi log phía server, bản thật có. |
| `ngoc_n05_zap_input.mp4` | Tổng quát hóa: Cùng Prompt A cho output ZAP | Cùng Prompt A, đầu vào là 4 cảnh báo ZAP của Hương: Claude gán REAL cho CORS `*`, `X-Powered-By`, thiếu `X-Content-Type-Options`; NEED MORE INFO (nghiêng về REAL) cho cảnh báo mật khẩu trong response vì ZAP chỉ đưa một chữ làm bằng chứng. |

**Ghi chú cho khai báo AI:** Clip quay màn hình thật (VS Code và Claude Code chạy trong VS Code, mỗi clip một phiên mới), không dựng cảnh. Câu trả lời của Claude trong clip n02, n04, n05 được lưu nguyên văn kèm đối chiếu: `scripts/ai_triage/demo_n02_promptA_claude_output.md`, `demo_n04_promptC_sqli_output.md`, `demo_n05_promptA_zap_output.md`.

## 5. Phần animation (Hương dựng, agent sinh hình)

| Cảnh | Nội dung | Ý chính lấy từ |
| --- | --- | --- |
| t00 | Mở đầu: EShop, 6 nguyên lý, SAST vs DAST vs AI | Ngọc (User_Guide §1) |
| t10 | Semgrep: SAST, pattern/taint, A05 + A10 | An (§2.2, §4.2, §4.5.1) |
| t20–t22 | A01: BFLA/BOLA/BOPLA; vì sao baseline bỏ sót; Automation Framework | Hương (§4.3, §4.5.2) |
| t30 | AI triage: template dùng chung, nhãn tham chiếu NIST | Ngọc (§4.4, `scripts/ai_triage/`) |
| t40 | Tổng kết: ma trận ai tìm ra gì + failure modes | Cả nhóm (§5, slide 11–12) |

Mọi cảnh đều có thuyết minh EN bằng TTS (Edge `en-US-AndrewNeural`). Người phụ trách mỗi đoạn **duyệt lời thuyết minh** của đoạn mình trước khi sinh giọng.

## 6. Mốc thời gian (23/10, hạn nộp 00h 24/10)

| Mốc | Việc | Ai |
| --- | --- | --- |
| 19:00 | Gửi clip thô + mô tả + ý lý thuyết cho Hương | An, Ngọc, Hương |
| 20:30 | Hương gửi lời thuyết minh từng đoạn để duyệt | Hương |
| 21:00 | Duyệt xong lời thuyết minh | Từng người |
| 22:30 | Render, đăng YouTube (unlisted), điền `demo/demo-videos.md` | Hương |
| 23:00 | Gắn link video vào slide | Ngọc |

## 7. Khai báo (AI Usage Declaration + `demo/demo-videos.md`)

- Clip demo: quay màn hình thật trên EShop local, mỗi người quay đoạn của mình.
- Thuyết minh: giọng TTS Edge `en-US-AndrewNeural`; lời thuyết minh do Claude soạn từ clip, người phụ trách từng đoạn duyệt.
- Animation lý thuyết: code Remotion do Claude Code viết (dựa trên template fit-video-template của Cuong IT), Hương điều khiển và duyệt.
