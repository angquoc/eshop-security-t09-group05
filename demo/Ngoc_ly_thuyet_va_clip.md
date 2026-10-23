# Phần của Ngọc cho video demo: Ý lý thuyết + clip AI

**Gửi:** Hương (điều phối video). **Từ:** Nguyễn Thị Ánh Ngọc (23120061). **Ngày:** 23/10/2026.
**Căn cứ:** `demo/Kich_ban_quay_video.md` mục 4.3 và mục 5 (cảnh t00, t30).
Lời thuyết minh viết bằng tiếng Anh (thuyết minh video bắt buộc tiếng Anh). Mọi con số dưới đây lấy từ file trong repo, có ghi nguồn để Hương kiểm.

---

## 1. Cảnh t00: Mở đầu (~40 s)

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

## 2. Cảnh t30: AI triage (~30–40 s)

- **One prompt template, reused** for SAST output (Semgrep JSON) and DAST output (ZAP JSON). Each finding gets REAL, FALSE POSITIVE or NEED MORE INFO, with a reason that quotes the code.
- Before scoring the AI, we built **reference labels** with the warning categories of NIST SP 500-297, and a team member reviewed all 13.
- **Six setups** (Claude, Claude with a Trail of Bits skill, ChatGPT Plus and Free, Gemini Plus and Pro): **no opposite conclusion** on the 11 findings with a clear answer. Where they differed: "need more info" caused by missing code, overconfident wording, and wrong OWASP/CWE codes.
- **Business logic:** Given the coupon requirement, Claude found **four coupon-rule violations in about 40 seconds** that Semgrep and the ZAP baseline missed. We confirmed them with real requests.

Nguồn: `scripts/ai_triage/comparison_6_runs.md`, `scripts/ai_triage/reference_labels.md`, `scripts/ai_triage/promptD_fr09_claude_output.md`, `report/User_Guide.md` §4.4.

---

## 3. Clip AI (đoạn 4 của video)

**Thư mục Google Drive (Anyone with the link: Viewer):** `TODO(Ngọc): dán link sau khi upload`

| Clip | Kịch bản | Mô tả (clip cho thấy gì) |
| --- | --- | --- |
| `ngoc_n01_template.mp4` | Chuẩn bị: Template dùng chung | TODO(Ngọc) |
| `ngoc_n02_triage.mp4` | Cơ bản: Claude phân loại 13 finding Semgrep | TODO(Ngọc) |
| `ngoc_n03_compare.mp4` | Phức tạp + điểm yếu: So sánh 6 cách chạy | TODO(Ngọc) |
| `ngoc_n04_ai_fix.mp4` | PoC + fix: Fix AI vs fix thật (SQLi) | TODO(Ngọc) |
| `ngoc_n05_zap_input.mp4` | Tổng quát hóa: Cùng Prompt A cho output ZAP | TODO(Ngọc) |

**Ghi chú cho khai báo AI:** Clip quay màn hình thật (VS Code và claude.ai), không dựng cảnh. Câu trả lời của Claude trong clip được lưu nguyên văn vào `scripts/ai_triage/` sau khi quay.
