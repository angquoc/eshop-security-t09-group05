**Faculty of Information Technology (FIT) – Ho Chi Minh City University of Science (HCMUS)**

**CS423 / CSC13003 – Software Testing (AI-augmented · 2026)**

**AI POLICY · TEMPLATES — 2026 v1.0**

# AI Use Disclosure Form

*Attach to assignments where AI was used in any permitted capacity.*

*Adapted from Med Kharbach, PhD (2026) — AI Use Policy Templates for Higher Education. CC BY-NC-SA 4.0. This adaptation is prepared for FIT@HCMUS – CS423 / CSC15003 Software Testing course.*

## 1. Course & Student Info

| Field | Value |
|---|---|
| Course: | CS423 / CSC13003 – Software Testing |
| Assignment ID: | Seminar T09 (Group05) |
| Assignment Title: | T09 Security Testing (SAST/DAST) on EShop |
| AI Use Category (1–5): | Category 5 (AI-integrated work, as set for all seminars) |
| Date: | 02/12/2026 (in-class presentation) |
| Student name: | Hồ Thùy Hương |
| Student ID: | 23120046 |

## 2. Disclosure Questions

### 1. AI tool(s) used:

*List every AI tool used for this assignment (e.g., AI Tool (e.g., ChatGPT, Claude, Gemini), ChatGPT, GitHub Copilot, Cursor, Gemini).*

Claude (Anthropic) in Claude Code, model claude-opus-5-5: Main AI for the whole seminar (W04 to W11).

Edge TTS (Microsoft), voice en-US-AndrewNeural: English narration of the Lần 2 demo video (W05).

VieNeu-TTS (voice "Hải Đăng") and faster-whisper, both run locally: Vietnamese narration of the theory video and a listening check for misread words (W10).

### 2. Stage(s) of the assignment where AI was used:

*Tick all that apply: [x] brainstorming  [x] outlining  [x] drafting  [x] feedback  [x] revision  [x] coding  [x] data analysis  [x] visual design  [x] other (specify).*

Other: Video editing (cuts, step subtitles, YouTube timelines), text-to-speech narration, weekly notes and prompt logs extracted from the transcripts.

Not done by AI: The screen recordings of my ZAP demo, which I recorded myself in ZAP Desktop.

### 3. Main prompts or tasks given to the AI:

*Paste the 2–3 most impactful prompts verbatim. For the full transcript, attach Appendix A (prompt\_log.md).*

Start of my ZAP work (02:02 16/10/2026, W04): "Tạo 2 file trong admin/weekly/W04/ bằng MSSV của mình để ghi log AI (có quy định trong đó) [...] Phân công ở admin/Phan\_cong.md và admin/Roadmap\_15-23.md. đọc các file trên và bắt dầu thực hiện các công việc của huong"

Slide rework after the lecturer's notes (19:51 28/11/2026, W11): "với phần demo trước buổi seminar thầy có các góp ý như bên dưới liên quan đến semgrep, nhưng phần zap cũng cần kiểm tra lại và chỉnh sửa nếu có các lỗi mà thầy đã đề cập [...] mỗi thay đổi là một commit và push luôn lên git"

Theory video (01:14 25/11/2026, W10): "làm thêm 1 video lý thuyết bằng, đưa cho tôi xem script và các hình ảnh, nội dung sẽ đưa lên video trước (làm theo slide html), khi tôi duyệt hết thì bắt đầu làm video"

Full transcripts: admin/weekly/W04 to W11/23120046\_prompt\_log.md.

### 4. Specific parts of the work AI contributed to:

*Be specific. Example: 'AI generated TC01–TC15 in Section 3.2; I rewrote TC04 and TC11; AI did NOT contribute to Sections 1, 2, 4, or the AI Critique.'*

AI wrote the first draft of most files in my part (A01 Broken Access Control with OWASP ZAP), and I reviewed each one before it was committed: The ZAP plan, custom rule, data-driven job and fix patch (scripts/zap/); my User\_Guide sections (§2.1, §2.3, §3.2, §4.3, §4.5.2); the ZAP slides of the deck; the recording guides; the subtitles and timelines of the ZAP videos; the storyboard and narration of the theory video; my weekly notes.

AI also ran the ZAP baseline scans (web, API, admin site) and drafted the triage of the alerts.

AI did not decide: The scope of my part, which proposals to keep or revert, the wording of the access-control definition on slide 38 and the BOPLA example. I recorded every demo clip myself and presented the ZAP part on 02/12/2026.

### 5. How I reviewed, revised, or verified the AI output:

*Describe your verification method (ran the test, checked the spec, asked the TA, looked up RFC, cross-checked with the ISTQB syllabus, etc.).*

I re-ran run\_a01.sh on the real EShop before and after the fix (before: 6 checkpoint mismatches and 10 CSV rows with 4 mismatches; after: 0), and the same checks again by hand in ZAP Desktop for video v3.

I re-checked ZAP alerts with curl -I and found false positives from the alert URLs (Vite hot-reload token, node\_modules).

Every slide change was a proposal first; I chose, rejected or rewrote it before the edit, and checked facts in server.js (e.g. the BOPLA example at lines 118 to 133).

Scan numbers came only from real runs; I reverted AI changes I had not approved (6 commits on another member's slides, 4 extra ZAP rules).

### 6. Citation (if required by course style guide):

*Software Testing uses the IEEE style. Example: Anthropic. (2026). AI Tool (e.g., ChatGPT, Claude, Gemini) [Large language model]. https://claude.ai*

[1] Anthropic, "Claude (claude-opus-5-5) in Claude Code," large language model, 2026. [Online]. Available: https://claude.ai

[2] Microsoft, "Edge TTS, voice en-US-AndrewNeural," text-to-speech service, 2026.

[3] "VieNeu-TTS," Vietnamese text-to-speech model, run locally, 2026.

[4] SYSTRAN, "faster-whisper," speech recognition model, run locally, 2026. [Online]. Available: https://github.com/SYSTRAN/faster-whisper

## 3. Statement of Honesty

*By signing below, I confirm that the disclosure above is accurate and complete. I understand that undisclosed or false disclosure of AI use is treated as academic misconduct and may result in a 0 grade for the assignment and disciplinary referral.*

## Signature

| Field | Value |
|---|---|
| Student name (printed): | Hồ Thùy Hương |
| Student ID: | 23120046 |
| Class / Cohort: | Kiểm thử phần mềm - CQ2023/3 |
| Course: | CS423 / CSC13003 – Software Testing |
| Instructor: | Lâm Quang Vũ |
| Date: | 09/12/2026 |
| Signature: | <img src="signature_23120046.png" alt="Signature" style="height:1.8cm"> |

## References

- Kharbach, M. (2026). AI Use Policy Templates for Higher Education. CC BY-NC-SA 4.0.
- ISTQB Foundation Level Syllabus (latest version).
- Hardman, P. (2025). A Post-AI Learning Taxonomy.
- Fuster Rabella, M. (2025). OECD Education Working Paper No. 338.
- Perkins, M., Roe, J., & Furze, L. (2025). AI Assessment Scale.
- Anthropic (2025). Building reliable AI test agents — engineering blog.
- DeepEval & Promptfoo documentation — testing frameworks for LLM systems.
