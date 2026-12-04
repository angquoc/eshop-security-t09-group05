# Demo videos: T09 Security Testing (SAST / DAST) on EShop

Group05, CS423/CSC13003 Software Testing (AI-First 2026).

| Name | Link | Format |
| --- | --- | --- |
| Group05 - T09 Security Testing Videos (playlist) | https://www.youtube.com/playlist?list=PLHFjf_dr87Y0 | YouTube playlist: one theory video and the demo videos of Semgrep, OWASP ZAP and AI (Claude), real screen recordings on EShop, Vietnamese subtitles |

The same link is on the "Video demo" slide of the deck (`slides/Seminar_Slides_vi.pdf`, summary section).

## What the demo videos show

Summary taken from the "Video demo" slide. Each tool is shown at the same levels: setup, a simple demo, a complex demo and data-driven testing.

| Part | Semgrep (SAST) | OWASP ZAP (DAST) | AI (Claude) |
| --- | --- | --- | --- |
| Setup | Pull the Docker image, check the version | Docker image 2.17.0, ZAP Desktop | 13 rulesets merged into 13 alerts |
| Simple demo | OWASP ruleset: 3 findings, all on one key | Baseline scan: 6 alerts, 0 access control bugs | Prompt A: 11/11 labels match the reference |
| Complex demo | Three custom rules: 20 findings, confirmed with a PoC | Checkpoint, custom rule, fix the code and run again | Prompt D: 4 coupon bugs; 3 confirmed with real requests (#39 to #41), 1 by reading the code (#42) |
| Skills | | | 4 skills: triage, compare requirement with code, write test cases, propose a fix; after the fix the test cases pass 6/6 |
| Data-driven | `semgrep --test`, `--error` | CSV of 10 rows: 4 mismatches down to 0; Fuzzer | One prompt, many inputs |

The Semgrep numbers are the result at recording time (three custom rules, 20 findings). The rule file now has five rules and finds 39 findings on EShop (`scripts/semgrep_eshop_rules.yaml`, `admin/weekly/W11/23120017/semgrep_5_rules_scan.txt`).

## Theory video

The playlist also has a theory video (9 chapters, Vietnamese subtitles). It gives the background for the whole seminar without repeating the demos, and ends with how the traces a bug leaves lead to the choice of tool.
