# Demo video: T09 Security Testing (SAST / DAST) on EShop

Group05, CS423/CSC13003 Software Testing (AI-First 2026).

| Name | Link | Length | Format |
| --- | --- | --- | --- |
| Group05-SecurityTesting demo video | https://www.youtube.com/watch?v=3zcaJJuI9Fg | 7:23 | YouTube (Unlisted: anyone with the link can watch), 1920×1080, English narration, white background |

**Summary:** Theory animations alternate with real screen recordings made by each member on EShop. Semgrep (SAST) finds the injection bugs only with custom rules. OWASP ZAP (DAST) misses broken access control in a baseline scan but catches all five issues with authenticated checkpoints. Claude triages both tools' output with one prompt template and is scored against human-reviewed reference labels. Every tool is paired with a real run: 1 traditional feature + 1 AI feature.

## Sections

| # | Section | Owner | What it shows |
| --- | --- | --- | --- |
| 1 | Introduction | Ngọc | Security testing goal, the six security principles with an EShop example each, SAST vs DAST vs IAST vs SCA vs AI |
| 2 | Semgrep (SAST): A05 Injection, A10 | An | Install; `p/owasp-top-ten` misses the injection bugs; custom EShop rules; Record & Playback (saved rule file), Data-driven (`semgrep --test`), Checkpoint (`--error` exit code); PoC: SQL injection and stored XSS |
| 3 | OWASP ZAP (DAST): A01 Broken Access Control | Hương | Install; baseline scan misses A01; manual check with `curl`; Record & Playback in ZAP Desktop; Automation Framework checkpoints before and after the fix; Data-driven order checks from a CSV and with the Fuzzer; custom passive rule for the password in the response |
| 4 | Claude (AI) | Ngọc | The shared prompt template; Prompt A triages 13 Semgrep findings; six AI setups scored against reference labels; AI fix vs real fix for the SQL injection; the same Prompt A on ZAP alerts; business-logic review of the coupon rules |
| 5 | Summary | All | How each tool misled us (failure modes); pair every tool with a real run |

## Sources and raw clips

- Video source code, scene plan and narration script: `demo/video/` (built by Hồ Thùy Hương with Remotion; voice by Edge TTS, `en-US-AndrewNeural`).
- Recording script for each member: `demo/recording-script-round2.md`.
- Ngọc's raw AI clips and their descriptions: `demo/recording-script-round2.md` §4.3; saved Claude answers: `scripts/ai_triage/demo_n02_*.md`, `demo_n04_*.md`, `demo_n05_*.md`.

## Correction

In section 4 (scene `t32_ai_logic`), the narration says the four coupon flaws found by Claude were each confirmed with real requests. Only three of them (#39 to #41) were confirmed with requests; #42 was confirmed by reading the code (`docs/audit/A06_A09_SSRF.md` §1.6). The narration will be fixed in the final version.
