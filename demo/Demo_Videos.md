# Demo video: T09 Security Testing (SAST / DAST) on EShop

Group05, CS423/CSC13003 Software Testing (AI-First 2026).

**This file is the single list of every Group05 video link:** The final playlist (from 15/11/2026), the Lần 2 video (23/10/2026) and the raw screen recordings on Google Drive. Other files (video script, slides, weekly notes) link to this file instead of repeating the links.

## Final videos (playlist, filled after upload on 15/11/2026)

Playlist: ⏳ (Hương dán link sau khi đăng). Scenes, narration and who records what: `demo/Video_Script.md`.

| # | Video | YouTube link | Length |
| --- | --- | --- | --- |
| 1 | `theory_01_security_testing_basics` | ⏳ | |
| 2 | `semgrep_00_why` | ⏳ | |
| 3 | `semgrep_01_concepts` | ⏳ | |
| 4 | `semgrep_02_setup` | ⏳ | |
| 5 | `semgrep_03_simple_demo` | ⏳ | |
| 6 | `semgrep_04_complex_demo` | ⏳ | |
| 7 | `semgrep_05_data_driven` | ⏳ | |
| 8 | `semgrep_06_failure_modes` | ⏳ | |
| 9 | `zap_00_why` | ⏳ | |
| 10 | `zap_01_concepts` | ⏳ | |
| 11 | `zap_02_setup` | ⏳ | |
| 12 | `zap_03_simple_demo` | ⏳ | |
| 13 | `zap_04_complex_demo` | ⏳ | |
| 14 | `zap_05_data_driven` | ⏳ | |
| 15 | `zap_06_failure_modes` | ⏳ | |
| 16 | `ai_00_why` | ⏳ | |
| 17 | `ai_01_concepts` | ⏳ | |
| 18 | `ai_02_setup` | ⏳ | |
| 19 | `ai_03_simple_demo` | ⏳ | |
| 20 | `ai_04_complex_demo` | ⏳ | |
| 21 | `ai_05_data_driven` | ⏳ | |
| 22 | `ai_06_failure_modes` | ⏳ | |

`Demo_Screencast.mp4` (5–8 min, ≤ 100 MB) for Moodle: Cut from the `03` and `04` videos, uploaded to Moodle only.

## Lần 2 video (23/10/2026)

| Name | Link | Length | Format |
| --- | --- | --- | --- |
| Group05-SecurityTesting demo video | https://www.youtube.com/watch?v=3zcaJJuI9Fg | 7:23 | YouTube (Unlisted: anyone with the link can watch), 1920×1080, English narration, white background |

**Summary:** Theory animations alternate with real screen recordings made by each member on EShop. Semgrep (SAST) finds the injection bugs only with custom rules. OWASP ZAP (DAST) misses broken access control in a baseline scan but catches all five issues with authenticated checkpoints. Claude triages both tools' output with one prompt template and is scored against human-reviewed reference labels. Every tool is paired with a real run: 1 traditional feature + 1 AI feature.

### Sections of the Lần 2 video

| # | Section | Owner | What it shows |
| --- | --- | --- | --- |
| 1 | Introduction | Ngọc | Security testing goal, the six security principles with an EShop example each, SAST vs DAST vs IAST vs SCA vs AI |
| 2 | Semgrep (SAST): A05 Injection, A10 | An | Install; `p/owasp-top-ten` misses the injection bugs; custom EShop rules; Record & Playback (saved rule file), Data-driven (`semgrep --test`), Checkpoint (`--error` exit code); PoC: SQL injection and stored XSS |
| 3 | OWASP ZAP (DAST): A01 Broken Access Control | Hương | Install; baseline scan misses A01; manual check with `curl`; Record & Playback in ZAP Desktop; Automation Framework checkpoints before and after the fix; Data-driven order checks from a CSV and with the Fuzzer; custom passive rule for the password in the response |
| 4 | Claude (AI) | Ngọc | The shared prompt template; Prompt A triages 13 Semgrep findings; six AI setups scored against reference labels; AI fix vs real fix for the SQL injection; the same Prompt A on ZAP alerts; business-logic review of the coupon rules |
| 5 | Summary | All | How each tool misled us (failure modes); pair every tool with a real run |

## Sources and raw clips

- Video source code, scene plan and narration script of the Lần 2 video: `demo/video/` (built by Hồ Thùy Hương with Remotion; voice by Edge TTS, `en-US-AndrewNeural`). Lần 2 recording script: `demo/Kich_ban_quay_video.md`.
- Ngọc's clip descriptions: `demo/Ngoc_ly_thuyet_va_clip.md`; saved Claude answers: `scripts/ai_triage/demo_n02_*.md`, `demo_n04_*.md`, `demo_n05_*.md`.

**Raw screen recordings (Google Drive, Anyone with the link: Viewer).** Recorded on EShop in October 2026 for the Lần 2 video and reused in the final videos; each member may later add a slower re-recording with on-screen step captions to the same folder.

| Member | Tool | Clips | Drive folder |
| --- | --- | --- | --- |
| Trần Thanh An | Semgrep | `an_a01` – `an_a08` (8 clips) | https://drive.google.com/drive/folders/1Aj7poJ0J1e_MKA3iRoYezle0rLnjv3Jx |
| Hồ Thùy Hương | OWASP ZAP | `huong_d01` – `huong_d08` (15 files) | ⏳ (Hương tải lên rồi dán link) |
| Nguyễn Thị Ánh Ngọc | Claude (AI) | `ngoc_n01` – `ngoc_n05` (5 clips) | https://drive.google.com/drive/folders/18srbOq_u5kHd8PgMMU6_w4IFjl7175M6 |

Which clip is reused in which final video:

| Clip | Length | Shows | Used in (`demo/Video_Script.md`) |
| --- | --- | --- | --- |
| `an_a01_install` | 0:10 | Semgrep version in Docker | `semgrep_02` scene 2 |
| `an_a02_scan_owasp` | 0:15 | `p/owasp-top-ten` scan, no SQLi/XSS finding | `semgrep_03` scenes 1–3 |
| `an_a03_more_rules` | 0:25 | A ruleset / custom rule that finds the SQLi at `server.js:144` | `semgrep_04` scene 4, `semgrep_06` scene 1 |
| `an_a04_replay` | 0:17 | Same saved rule file, same result | `semgrep_05` scene 1 |
| `an_a05_rule_test` | 0:28 | `semgrep --test` passes | `semgrep_05` scenes 2–3 |
| `an_a06_error_gate` | 0:15 | `--error`, non-zero exit code | `semgrep_05` scene 4 |
| `an_a07_poc_sqli`, `an_a08_poc_xss` | 0:14, 0:43 | SQLi and XSS PoC before and after the fix | `semgrep_04` scene 6 |
| `huong_d01_install-1` – `-3` | 2:47 | `docker pull`, version 2.17.0, ZAP Desktop | `zap_02` scenes 2, 3, 6 |
| `huong_d02_baseline` | 2:14 | Baseline scan, HTML report, no access-control alert | `zap_03` scenes 3–4, 6; `zap_06` scene 1 |
| `huong_d03_manual` | 0:26 | Admin API with a user token: 200 | `zap_04` scene 1 (curl version) |
| `huong_d04_record_replay` | 1:18 | Manual Explore → History → Requester, replay with a user token | `zap_04` scene 1 |
| `huong_d05_checkpoints-1`, `-2` | 1:18 | Plan with `responseCode`, `run_a01.sh`, `Expected : 403 Received : 200` | `zap_04` scenes 3–5; `zap_06` scene 1 |
| `huong_d06_data_driven-1`, `-2` | 1:17 | `a01_bola_orders.csv`, `10 rows, 4 checkpoint mismatches` | `zap_05` scenes 2–4 |
| `huong_d06_data_driven-fuzzer` | 2:26 | Fuzzer on order ids 1–10 | `zap_05` scene 6 |
| `huong_d07_custom_rule` | 0:50 | `password_in_response.js`, High alert | `zap_04` scene 6 |
| `huong_d08_fix_after-1` – `-3` | 1:54 | Patch applied, `Automation plan succeeded!`, patch reverted | `zap_04` scene 7; `zap_05` scene 4 (after) |
| `ngoc_n01_template` | 0:46 | `scripts/ai_prompt_template.md`, Prompts A–D | `ai_02` scene 1 |
| `ngoc_n02_triage` | 1:58 | Build the input, Prompt A on 13 findings | `ai_02` scene 3; `ai_03` scenes 1–4 |
| `ngoc_n03_compare` | 0:38 | `comparison_6_runs.md` | `ai_05` scene 4 |
| `ngoc_n04_ai_fix` | 0:42 | Prompt C fix next to the real fix | `ai_04` scene 6 |
| `ngoc_n05_zap_input` | 1:04 | Same Prompt A on ZAP alerts | `ai_05` scene 3 |

## Correction

In section 4 (scene `t32_ai_logic`), the narration says the four coupon flaws found by Claude were each confirmed with real requests. Only three of them (#39 to #41) were confirmed with requests; #42 was confirmed by reading the code (`docs/audit/A06_A09_SSRF.md` §1.6). The narration will be fixed in the final version.
