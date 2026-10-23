# AI Usage Declaration: Group05, T09 Security Testing (SAST / DAST)

- **Course:** CS423 / CSC13003 Software Testing (AI-First 2026)
- **Members:** Trần Thanh An (23120017), Hồ Thùy Hương (23120046), Nguyễn Thị Ánh Ngọc (23120061)
- **Period covered:** W03 (proposal, Seminar Lần 1) to W05 (Seminar Lần 2), 15/10/2026 to 23/10/2026
- **Sources:** Each member's weekly note (`admin/weekly/W0*/<ID>.md`), the full prompt logs (§4), the AI disclosure of the proposal (`docs/Group05_Tool_Survey_Proposal.md` §6) and `report/User_Guide.md` Appendix A.

Every member used AI. The AI drafted, ran commands and explained; team members chose the scope, the tools and the labels, and checked every claim against the code, a real run or an original source before it was kept. The group is responsible for the accuracy of all AI-assisted content.

## 1. AI tools used

| Tool | Provider | Who | Purpose |
| --- | --- | --- | --- |
| Claude Code, `claude-opus-5-5` (clip n04: Claude Opus 4.8) | Anthropic | All three members | Main assistant: drafting, running tools, triage, PoC and fix drafts |
| Skill `vulnerability-triage-brocards` 0.1.3 (in Claude Code) | Trail of Bits, CC-BY-SA-4.0 | Ngọc | One triage run, compared with the plain prompt |
| ChatGPT (6 on Plus, unnamed model on Free) | OpenAI | Ngọc | Same triage prompt, for comparison only |
| Gemini (3.1 Pro on Plus, 4 Argon on Pro) | Google | Ngọc | Same triage prompt, for comparison only |
| Edge TTS, voice `en-US-AndrewNeural` | Microsoft | Hương | English narration of the demo video |

## 2. Use by week and member

| Week | Member | What the AI did | How the member checked it |
| --- | --- | --- | --- |
| W03 (proposal) | Group (drafted by Ngọc) | Drafted the tool comparison matrix and the proposal; suggested likely vulnerable areas of EShop from its source code | Tool facts checked on semgrep.dev (Assistant renamed to Multimodal, free tier limits, offline run); vulnerability descriptions compared with the EShop source; PoC claims left for later verification |
| W04 | Trần Thanh An | Summarised his scope; compared ways to run Semgrep on Windows (chose Docker); ran `p/owasp-top-ten` and exported text/JSON; matched findings to his scope; ran manual grep checks | Re-ran `semgrep --version` (1.180.0) and read the output; made the AI open every file:line (found a wrong line number for #26); fixed a grep that wrongly matched `error` (10/14 hits); marked the "why Semgrep missed it" part as a hypothesis |
| W04 | Hồ Thùy Hương | Git setup and branch; split her part (items 01–04, 13, 14) from the proposal; ran EShop locally (Vite needs Node ≥ 20); ran the ZAP baseline (Docker, 2.17.0) and triaged the alerts | Opened `server.js` to confirm items 1–5 by file:line; re-checked ZAP alerts with `curl -I`; identified false positives from the alert URLs (Vite HMR token, `node_modules`); decided her own scope |
| W04 | Nguyễn Thị Ánh Ngọc | Read the brief and EShop code; merged OWASP Top 10 (2021, 2025) and API Top 10 (2023) into 16 categories; matched them to EShop and `npm audit`; merged the members' vulnerability lists; set up the repo (README, CONTRIBUTING, assignment, roadmap) and the seminar document skeletons | Checked tool facts on semgrep.dev; read the EShop source to confirm each vulnerability (file:line); ran `npm audit`; chose tools and the group split herself |
| W05 | Trần Thanh An | Ran EShop locally; wrote and ran the data-driven PoC (SQLi + stored XSS) with checkpoints; wrote 3 custom Semgrep rules and their `semgrep --test` cases; wrote §4.5.1 and §4.5.3 of the User_Guide and slides 6, 9, 11; found CVEs and papers; used two subagents to review the PoC | Re-ran the PoC (5/5 PASS) and the rules (20 findings, 0 parse errors); tested the real fix by hand (payloads return 0 rows, a normal keyword 1); corrected #25 to self-XSS after the review (the cross-account case is #26); checked CVEs on NVD/cve.org and venues (ISSTA 2023, ICSE 2023) |
| W05 | Hồ Thùy Hương | Wrote the data-driven BOLA job for ZAP; re-ran the A01 plan before and after the fix; updated User_Guide §4.1, §4.3, §4.5.2 and the A01 slide; wrote the group recording script; built and rendered the demo video (Remotion animation, real clips, TTS narration); fixed git branch problems | Ran `run_a01.sh` on the real EShop (before the fix: 10 rows, 4 mismatches; after: 0, the owner's own orders still 200); recorded her 8 ZAP clips and confirmed each result on screen; reviewed the whole narration script; cut the video to 7:23 to meet the 5–8 minute rule |
| W05 | Nguyễn Thị Ánh Ngọc | Extended Semgrep scan (13 rulesets, 13 unique findings); prompt template (Prompts A to D); Prompt A runs in a subagent without file access; reference labels based on NIST SP 500-297 and the scoring of six AI setups; Prompt D on the coupon requirement; A06/A09/SSRF audit (EN + VI); her User_Guide sections and the merge of all sections; Activity worksheet and answer key; slides (EN + VI) and the PPTX deck; 5 AI demo clips; review of every pull request before merge | Reviewed all 13 reference labels and changed the "real" definition; had a timing claim measured instead of assumed (`timing_signal_bench.js`); opened every file:line in EShop; checked CVEs through the NVD API, paper venues and CORE ranks on the publisher pages and the ICORE portal, OWASP/CWE pairs on top10.owasp.org; ran the A06 PoC with real requests (#38 to #41, screenshots); recorded clip n04 as "not isolated" because it read the repo; reviewed the slides and the video narration |

## 3. Known limits and corrections

- **AI comparison:** One run per setup on 11 scored findings. It describes these runs and is not a ranking of models (`scripts/ai_triage/comparison_6_runs.md`).
- **Clip n04 (AI fix for SQLi):** The model read the repository, so the run is not isolated and is not used in the comparison.
- **Demo video, scene t32:** The narration says all four coupon flaws were confirmed with real requests. Only #39 to #41 were; #42 was confirmed by reading the code. Recorded in `demo/Demo_Videos.md`; to be fixed in the final video.
- **AI mistakes caught by members:** Wrong OWASP 2025 to CWE pairs in most triage runs; overconfident "safe" wording on one finding; an unexpanded `${USER_TOKEN}` in the first ZAP plan; a loose grep; a mislabelled XSS case (#25). Each is described in the User_Guide (§4.4, §5, §6) or the weekly notes.

## 4. Prompt logs (full text of every prompt)

| Member | W04 | W05 |
| --- | --- | --- |
| Trần Thanh An | `admin/weekly/W04/23120017_prompt_log.md` | `admin/weekly/W05/23120017_prompt_log.md` |
| Hồ Thùy Hương | `admin/weekly/W04/23120046_prompt_log.md` | `admin/weekly/W05/23120046_prompt_log.md` |
| Nguyễn Thị Ánh Ngọc | `admin/weekly/W04/23120061_prompt_log.md` | `admin/weekly/W05/23120061_prompt_log.md` |

AI outputs used as evidence are saved word for word in `scripts/ai_triage/`. The per-member signed disclosure ([AI-03]) is due after the seminar (Stage S8).
