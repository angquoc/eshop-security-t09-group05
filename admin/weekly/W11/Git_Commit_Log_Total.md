# Git Commit Log Total: Group05, tuần thực hành 11

- **Repo:** https://github.com/angquoc/eshop-security-t09-group05
- **Nhánh:** `main` tại `bf7d1ba`
- **Tuần W11:** 28/11 đến 04/12/2026 (thứ Bảy đến thứ Sáu)
- **Lệnh:** `git log main --no-merges --reverse --format="%h %ad %an %s"`; commit merge liệt kê riêng

## Git username và thành viên

| Git username (tên tác giả trong commit) | GitHub username | MSSV | Họ tên |
| --- | --- | --- | --- |
| `Tran Thanh An` | `Gaaus56` | 23120017 | Trần Thanh An |
| `thhuon`, `Ho Thuy Huong` | `thhuon` | 23120046 | Hồ Thùy Hương |
| `angquoc`, `Nguyễn Thị Ánh Ngọc` | `angquoc` | 23120061 | Nguyễn Thị Ánh Ngọc |

Merge bấm trên GitHub mang tên hiển thị của tài khoản (`Nguyễn Thị Ánh Ngọc`, `Ho Thuy Huong`).

## 1. Số commit

| Thành viên | Commit tuần W11 | PR merge tuần W11 | Commit từ đầu dự án |
| --- | --- | --- | --- |
| Trần Thanh An (23120017) | 13 | 0 | 50 |
| Hồ Thùy Hương (23120046) | 169 | 2 | 459 |
| Nguyễn Thị Ánh Ngọc (23120061) | 17 | 10 | 220 |
| **Tổng** | **199** | **12** | **729** |

Số commit đo mức hoạt động, không đo công sức; công việc cụ thể xem `Weekly_Report`.

## 2. Commit trong tuần W11 (cũ đến mới)

| # | Hash | Ngày | Thành viên | Nội dung |
| --- | --- | --- | --- | --- |
| 1 | `6df79d4` | 28/11/2026 19:56 | Hồ Thùy Hương | [slides] add English names and an example to each injection type on the Injection slide |
| 2 | `cb36057` | 28/11/2026 19:57 | Hồ Thùy Hương | [slides] name the papers cited on the Injection tool-criteria slide |
| 3 | `d3ffeb1` | 28/11/2026 19:57 | Hồ Thùy Hương | [slides] list the six places left after filtering and say why each needs a closer look |
| 4 | `3da2d7e` | 28/11/2026 19:58 | Hồ Thùy Hương | [slides] say search keyword instead of keyword on the safe-code slide |
| 5 | `7f0c101` | 28/11/2026 19:59 | Hồ Thùy Hương | [slides] name the line-144 bug and show its code on the OWASP-ruleset slide |
| 6 | `8ac1991` | 28/11/2026 20:01 | Hồ Thùy Hương | [slides] explain the test labels on the rule-testing slide and show the real test output |
| 7 | `c6c28ee` | 28/11/2026 20:02 | Hồ Thùy Hương | [slides] add an example to each access-control type on the BAC slide |
| 8 | `1a0f789` | 28/11/2026 20:03 | Hồ Thùy Hương | [slides] name the papers cited on the access-control tool-criteria slide |
| 9 | `1fd3394` | 28/11/2026 20:04 | Hồ Thùy Hương | [slides] say why the 17 routes need an access-control check |
| 10 | `3eeb5e7` | 28/11/2026 20:06 | Hồ Thùy Hương | [slides] name each access-control bug on the ZAP evidence slide |
| 11 | `aa9d452` | 28/11/2026 20:07 | Hồ Thùy Hương | [slides] say what the label is on the ZAP data-driven slide and show the real run |
| 12 | `bb8dd26` | 28/11/2026 20:08 | Hồ Thùy Hương | [slides] name the label and the bug on the ZAP checkpoint slide |
| 13 | `cb939b8` | 28/11/2026 20:08 | Hồ Thùy Hương | [slides] say access-control bugs instead of five bugs in the baseline-analysis title |
| 14 | `44c7de4` | 28/11/2026 20:12 | Hồ Thùy Hương | [slides] add a slide on writing the ZAP rule from the output a tester needs |
| 15 | `b7fc8a8` | 28/11/2026 20:13 | Hồ Thùy Hương | [slides] add a slide on where to get ZAP rules and how to customize one for EShop |
| 16 | `66badc6` | 28/11/2026 20:13 | Hồ Thùy Hương | [slides] mark the backup deck as the official deck in the slides README |
| 17 | `b684c5a` | 28/11/2026 20:16 | Hồ Thùy Hương | [slides] show the recorded admin request on the ZAP record-and-playback slide |
| 18 | `9e5d2d7` | 28/11/2026 20:17 | Hồ Thùy Hương | [slides] add an example to each ZAP feature on the ZAP-in-the-middle slide |
| 19 | `39514c6` | 28/11/2026 20:18 | Hồ Thùy Hương | [slides] show the real after-fix run and name the fixed bugs on the ZAP re-test slide |
| 20 | `adde131` | 28/11/2026 20:19 | Hồ Thùy Hương | [slides] show the real ZAP version output on the install slide |
| 21 | `4d5c785` | 28/11/2026 20:19 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 22 | `af8f821` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: explain the test labels on the rule-testing slide and show the real test output |
| 23 | `f854e42` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: name the line-144 bug and show its code on the OWASP-ruleset slide |
| 24 | `faee7c0` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: say search keyword instead of keyword on the safe-code slide |
| 25 | `3847f04` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: list the six places left after filtering and say why each needs a closer look |
| 26 | `911a6e3` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: name the papers cited on the Injection tool-criteria slide |
| 27 | `e6eabb2` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: add English names and an example to each injection type on the Injection slide |
| 28 | `a0158aa` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] write the counts as digits on the BAC types slide |
| 29 | `13cfe4f` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the BAC signs slide |
| 30 | `867efbd` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the BAC tool-criteria slide |
| 31 | `2ab225c` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the BAC tool-choice slide |
| 32 | `f54f88b` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the ZAP overview slide |
| 33 | `0002e64` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the baseline-scan slide |
| 34 | `2a3f55d` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the baseline-analysis slide |
| 35 | `6f42ff2` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the BAC starting-point slide |
| 36 | `d4f037f` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the route-filtering slide |
| 37 | `8c13745` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the expected-answer slide |
| 38 | `2156d14` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] explain Record and Playback on the ZAP record-and-playback slide |
| 39 | `76098c8` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] explain checkpoints on the ZAP checkpoint slide |
| 40 | `60b7d09` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] explain data-driven testing on the ZAP data-driven slide |
| 41 | `67fb00f` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP rule set-up slide |
| 42 | `4dde8bd` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP rule-sources slide |
| 43 | `dd45249` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP evidence slide |
| 44 | `ccb1d53` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the BAC results slide |
| 45 | `f306652` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the BAC fix slide |
| 46 | `0137f17` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP limits slide |
| 47 | `8db5d7e` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP best-practice slide |
| 48 | `d5550d0` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 49 | `d467126` | 28/11/2026 20:40 | Hồ Thùy Hương | [slides] crop the History screenshot itself on the record-and-playback slide |
| 50 | `6dc357d` | 28/11/2026 20:40 | Hồ Thùy Hương | [slides] re-export the official deck after the slide 49 image fix |
| 51 | `c7bb009` | 28/11/2026 21:53 | Hồ Thùy Hương | [slides] turn the BAC types slide into an overview with the full names |
| 52 | `31b7182` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] add a slide for BFLA |
| 53 | `af2af0d` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] add a slide for BOLA |
| 54 | `06fdb52` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] add a slide for BOPLA |
| 55 | `5d38ff0` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] add a slide on where access-control signs show up |
| 56 | `3727b29` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] caption each code image with what is missing instead of line numbers |
| 57 | `c013c00` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] drop the at-runtime box from the code-signs slide |
| 58 | `98b6045` | 28/11/2026 22:01 | Hồ Thùy Hương | [slides] revert: add a slide for BOPLA |
| 59 | `d7f08b3` | 28/11/2026 22:01 | Hồ Thùy Hương | [slides] revert: add a slide for BOLA |
| 60 | `18978ab` | 28/11/2026 22:01 | Hồ Thùy Hương | [slides] revert: add a slide for BFLA |
| 61 | `06b4144` | 28/11/2026 22:02 | Hồ Thùy Hương | [slides] put the 3 access-control types on the BAC definition slide without a table |
| 62 | `7625a4b` | 28/11/2026 22:02 | Hồ Thùy Hương | [slides] drop the closing line of the code-signs slide |
| 63 | `0bca313` | 28/11/2026 22:02 | Hồ Thùy Hương | [slides] update the official deck size in the slides README |
| 64 | `a57dbe3` | 28/11/2026 22:02 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 65 | `09bc183` | 28/11/2026 22:33 | Hồ Thùy Hương | [slides] explain the baseline-scan flags |
| 66 | `1ef2143` | 28/11/2026 22:33 | Hồ Thùy Hương | [slides] add the Windows and macOS note to the baseline-scan command |
| 67 | `ff6e7b9` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] reword why the 17 routes need checking and drop the remaining-routes line |
| 68 | `8b33e6f` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] shorten the lead of the expected-result slide |
| 69 | `a644b57` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] say where to copy the token on the record-and-playback slide |
| 70 | `04f9bb0` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] drop the bug number on the record-and-playback slide |
| 71 | `f20779a` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] rewrite the checkpoint guide without the group script, over 2 slides |
| 72 | `da97173` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] rewrite the data-driven guide with the ZAP Fuzzer, over 2 slides |
| 73 | `16e814c` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] add a slide on why ZAP needs a custom rule |
| 74 | `49e0d84` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] rewrite the rule set-up as a step-by-step guide, over 2 slides |
| 75 | `eb02c75` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] turn the rule-sources slide into sources plus running the rule from a plan |
| 76 | `38b19c3` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] drop the BAC types-results slide |
| 77 | `69bc66e` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] rewrite the fix slide without the group patch and script |
| 78 | `e1ee7e2` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] say best practices in the ZAP best-practice title |
| 79 | `8d4e8d0` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] update the official deck size in the slides README |
| 80 | `2da01e3` | 28/11/2026 22:35 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 81 | `d4d0e4a` | 28/11/2026 22:51 | Hồ Thùy Hương | [slides] explain the Fuzzer on the data-driven slide |
| 82 | `90be094` | 28/11/2026 22:51 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 83 | `e0a70a5` | 28/11/2026 23:09 | Trần Thanh An | [slides] define SQL injection and XSS with EShop examples on slides 16-18 of the backup deck |
| 84 | `efdc519` | 28/11/2026 23:09 | Trần Thanh An | [slides] move the Injection approach before the tool choice and add worked examples on slides 19-23 of the backup deck |
| 85 | `7effd00` | 28/11/2026 23:09 | Trần Thanh An | [slides] add the tester output slide and name papers P1 and P10 on slides 24-26 of the backup deck |
| 86 | `0fd152d` | 28/11/2026 23:09 | Trần Thanh An | [slides] explain built-in rules, rule structure and rule tests on slides 27-37 of the backup deck |
| 87 | `f62d954` | 28/11/2026 23:09 | Trần Thanh An | [slides] add PoC and fix evidence to the Injection results and the A10 slide of the backup deck |
| 88 | `f055d6e` | 28/11/2026 23:09 | Trần Thanh An | [slides] re-export the backup deck to PDF and PPTX |
| 89 | `8c58e7b` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] add a slide on what a ZAP rule is |
| 90 | `411375b` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] add a slide on when a ZAP rule is needed |
| 91 | `b8fd49e` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] move the rule-sources slide next to the when-to-set-up slide |
| 92 | `09ff3d0` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] keep only built-in rules on the sources slide and give running the rule from a plan its own slide |
| 93 | `5dea614` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] update the official deck size in the slides README |
| 94 | `20b1ed3` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 95 | `879de92` | 28/11/2026 23:43 | Hồ Thùy Hương | [slides] swap the rule-sources and rule set-up slides |
| 96 | `793e60e` | 28/11/2026 23:43 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 97 | `937b92e` | 28/11/2026 23:51 | Hồ Thùy Hương | [slides] number the steps of the run-rule slide from 1 |
| 98 | `1934460` | 28/11/2026 23:52 | Hồ Thùy Hương | [slides] drop the run-rule-in-plan slide |
| 99 | `558ef64` | 28/11/2026 23:52 | Hồ Thùy Hương | [slides] recheck the password alert in ZAP Desktop on the fix slide |
| 100 | `684f0ef` | 28/11/2026 23:52 | Hồ Thùy Hương | [slides] update the official deck size in the slides README |
| 101 | `fa9640a` | 28/11/2026 23:52 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 102 | `d63146a` | 28/11/2026 23:57 | Hồ Thùy Hương | [slides] list passive and active rules under the rule definition |
| 103 | `d3d21a8` | 28/11/2026 23:57 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 104 | `5078a5a` | 29/11/2026 00:03 | Hồ Thùy Hương | [slides] drop the bullets before the two rule types |
| 105 | `27a5c8a` | 29/11/2026 00:03 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 106 | `bb835b9` | 29/11/2026 00:06 | Hồ Thùy Hương | [slides] keep the bullets for the two rule types but take them out of the left bar |
| 107 | `8ad2fd9` | 29/11/2026 00:06 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 108 | `c356c20` | 29/11/2026 01:53 | Hồ Thùy Hương | [slides] reword the specification sign on the access-control signs slide |
| 109 | `559f6e6` | 29/11/2026 01:53 | Hồ Thùy Hương | [slides] add "cũng" to the UI sign on the access-control signs slide |
| 110 | `5005827` | 29/11/2026 01:53 | Hồ Thùy Hương | [slides] keep one concrete request/response example on the signs slide |
| 111 | `3b3f5a7` | 29/11/2026 01:53 | Hồ Thùy Hương | [slides] replace the closing lines of the signs slide with the general way to find access-control bugs |
| 112 | `f1dbb5f` | 29/11/2026 01:56 | Hồ Thùy Hương | [slides] put the ZAP results slide on the main path |
| 113 | `9d7be7c` | 29/11/2026 01:57 | Hồ Thùy Hương | [slides] point the presentation script at the official deck |
| 114 | `7e789de` | 29/11/2026 01:58 | Hồ Thùy Hương | [slides] renumber the slides of the opening, Semgrep, AI, summary, activity and Q&A parts of the script |
| 115 | `efcd3cb` | 29/11/2026 01:58 | Hồ Thùy Hương | [slides] rewrite the ZAP part of the presentation script for the official deck |
| 116 | `a69b30b` | 29/11/2026 01:59 | Hồ Thùy Hương | [slides] list the open questions the official deck raises for the script |
| 117 | `216e181` | 29/11/2026 02:03 | Hồ Thùy Hương | [slides] say the missing check is the dangerous spot on the code-signs slide |
| 118 | `52fc525` | 29/11/2026 02:20 | Nguyễn Thị Ánh Ngọc | [slides] rename the 91-slide deck to Seminar_Slides_vi as the presentation deck |
| 119 | `399725f` | 29/11/2026 02:20 | Hồ Thùy Hương | [slides] drop the version caption on the ZAP install slide |
| 120 | `505cfb7` | 29/11/2026 02:20 | Nguyễn Thị Ánh Ngọc | [slides] apply the lab instructor's feedback on terms, definitions and screenshots |
| 121 | `df6201b` | 29/11/2026 02:20 | Nguyễn Thị Ánh Ngọc | [slides] rewrite the Insecure Design section around the four AI skills |
| 122 | `7772d24` | 29/11/2026 02:20 | Nguyễn Thị Ánh Ngọc | [archive] move the 84-slide deck to archive/slides/deck84 |
| 123 | `bedf554` | 29/11/2026 02:25 | Hồ Thùy Hương | [slides] reword the lead of the route-selection slide |
| 124 | `3979bb8` | 29/11/2026 02:27 | Nguyễn Thị Ánh Ngọc | [slides] update the talk script for the 91-slide deck and a 30-minute slot |
| 125 | `839e80e` | 29/11/2026 02:30 | Hồ Thùy Hương | [slides] reword the takeaway of the baseline-limits slide |
| 126 | `dd775ba` | 29/11/2026 02:40 | Hồ Thùy Hương | [slides] say what ZAP does when a checkpoint fails |
| 127 | `60d155c` | 29/11/2026 02:42 | Hồ Thùy Hương | [slides] name the ZAP feature that runs the checkpoints |
| 128 | `e2b53bc` | 29/11/2026 02:42 | Hồ Thùy Hương | [slides] retitle the plan-run slide "Checkpoints: Chạy plan trên ZAP" |
| 129 | `83edad2` | 29/11/2026 02:53 | Hồ Thùy Hương | [slides] drop the paper-slide pointer on the ZAP criteria slide |
| 130 | `5bb656d` | 29/11/2026 02:54 | Hồ Thùy Hương | [slides] gloss the access-control abbreviations after the types slide |
| 131 | `6446174` | 29/11/2026 02:54 | Hồ Thùy Hương | [slides] put the active-rule example on its own line |
| 132 | `de1d029` | 29/11/2026 02:54 | Hồ Thùy Hương | [slides] mark the checkpoint example on the custom-rule slide |
| 133 | `e6df793` | 29/11/2026 02:54 | Hồ Thùy Hương | [slides] say built-in ZAP rules only find generic issues |
| 134 | `f44a434` | 29/11/2026 02:55 | Hồ Thùy Hương | [slides] widen the bug column of the ZAP results table |
| 135 | `ddcca78` | 29/11/2026 02:58 | Hồ Thùy Hương | [slides] rewrite the built-in-rule example on the custom-rule slide |
| 136 | `c198e18` | 29/11/2026 02:58 | Hồ Thùy Hương | [slides] set the conclusion of the custom-rule slide apart |
| 137 | `c5166c0` | 29/11/2026 02:58 | Hồ Thùy Hương | [slides] put the passive-rule example on its own line |
| 138 | `1d2999d` | 29/11/2026 02:58 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 139 | `abec2ed` | 29/11/2026 03:04 | Hồ Thùy Hương | [slides] define a ZAP rule as code that expresses a rule |
| 140 | `3ca5f73` | 29/11/2026 03:04 | Hồ Thùy Hương | [slides] say what built-in and custom ZAP rules are made of |
| 141 | `0b4a9ac` | 29/11/2026 03:06 | Hồ Thùy Hương | [slides] move the ZAP-feature table to the end of the custom-rule slide |
| 142 | `be472cb` | 29/11/2026 03:07 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 143 | `122030c` | 29/11/2026 03:20 | Hồ Thùy Hương | [slides] merge the why and when of custom ZAP rules into one slide |
| 144 | `d2460db` | 29/11/2026 03:20 | Hồ Thùy Hương | [slides] delete the old when-to-set-up-rule slide |
| 145 | `f54dc2c` | 29/11/2026 03:22 | Hồ Thùy Hương | [slides] renumber the script after slides 56 and 57 were merged |
| 146 | `8f97ade` | 29/11/2026 03:22 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 147 | `131fbe2` | 29/11/2026 03:22 | Hồ Thùy Hương | [slides] update the official deck's slide counts in the slides README |
| 148 | `a64388e` | 29/11/2026 03:23 | Hồ Thùy Hương | [slides] shrink the takeaway line on the custom-rule slide |
| 149 | `9be59fd` | 29/11/2026 03:27 | Hồ Thùy Hương | [slides] say rules follow the bug, not the ZAP feature, on the custom-rule slide |
| 150 | `981f43f` | 29/11/2026 03:27 | Hồ Thùy Hương | [slides] spell out the content-error example on the custom-rule slide |
| 151 | `3ea4d30` | 29/11/2026 03:27 | Hồ Thùy Hương | [slides] spell out the app-specific-rule example on the custom-rule slide |
| 152 | `bb3c8db` | 29/11/2026 03:28 | Hồ Thùy Hương | [slides] tighten the custom-rule slide so it fits |
| 153 | `c8a3479` | 29/11/2026 03:29 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 154 | `70044f6` | 29/11/2026 03:32 | Hồ Thùy Hương | [slides] move the built-in rule sources right after the rule definition |
| 155 | `20a9710` | 29/11/2026 03:32 | Hồ Thùy Hương | [slides] restore the passive and active scan rows of the rule table |
| 156 | `1364da3` | 29/11/2026 03:34 | Hồ Thùy Hương | [slides] drop the vertical bar on the built-in rule sources slide |
| 157 | `56fb2df` | 29/11/2026 03:35 | Hồ Thùy Hương | [slides] rewrite the 2 reasons for a custom rule as conditions |
| 158 | `d106057` | 29/11/2026 03:36 | Hồ Thùy Hương | [slides] retitle the box on the built-in rule sources slide |
| 159 | `120c705` | 29/11/2026 03:36 | Hồ Thùy Hương | [slides] start each item on the built-in rule sources slide with its purpose |
| 160 | `574f1a0` | 29/11/2026 03:37 | Hồ Thùy Hương | [slides] colour the item labels on the built-in rule sources slide |
| 161 | `d3a77fa` | 29/11/2026 03:37 | Hồ Thùy Hương | [slides] put each item detail under its label on the built-in rule sources slide |
| 162 | `b4ac3c7` | 29/11/2026 03:41 | Hồ Thùy Hương | [slides] explain what "tự chạy" means in the rule table |
| 163 | `f25f04e` | 29/11/2026 03:43 | Hồ Thùy Hương | [slides] say where to click for each way to use built-in rules |
| 164 | `cc72e57` | 29/11/2026 03:47 | Hồ Thùy Hương | [slides] rename the second column of the ZAP limits table |
| 165 | `8b1189c` | 29/11/2026 03:47 | Hồ Thùy Hương | [slides] spell out the 5 rows of the ZAP limits table |
| 166 | `0e2327b` | 29/11/2026 03:48 | Hồ Thùy Hương | [slides] fit the ZAP limits table after the longer rows |
| 167 | `1007845` | 29/11/2026 03:51 | Hồ Thùy Hương | [slides] cite a source and add an EShop example for each ZAP best practice |
| 168 | `9a98332` | 29/11/2026 03:53 | Hồ Thùy Hương | [slides] lead the ZAP results slide with a numbered screenshot |
| 169 | `5984861` | 29/11/2026 03:53 | Hồ Thùy Hương | [slides] fit the numbered ZAP results slide |
| 170 | `a5f184c` | 29/11/2026 03:57 | Hồ Thùy Hương | [slides] drop the Job lines and enlarge the ZAP results image |
| 171 | `bd22ee7` | 29/11/2026 04:02 | Hồ Thùy Hương | [slides] re-export the official deck to PDF |
| 172 | `e639438` | 29/11/2026 04:02 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 173 | `507c3f3` | 29/11/2026 14:24 | Hồ Thùy Hương | [demo] add ZAP Desktop screenshots taken from the demo clips |
| 174 | `0389d70` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | feat(slides): rework theory and closing slides |
| 175 | `e435a9a` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | feat(slides): restructure the injection chapter around a shared outline |
| 176 | `a11f259` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | feat(slides): restructure the access control chapter around a shared outline |
| 177 | `5854bd1` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | feat(slides): restructure the insecure design chapter around four skills |
| 178 | `c726c8f` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | chore(slides): re-export pdf and pptx, update slide count |
| 179 | `db156c1` | 29/11/2026 16:32 | Nguyễn Thị Ánh Ngọc | fix(slides): keep inline tags in the text line when exporting pptx |
| 180 | `56d4e33` | 01/12/2026 18:04 | Hồ Thùy Hương | [slides] reword the BOLA and BOPLA definitions on slide 38 |
| 181 | `bb50803` | 01/12/2026 18:12 | Hồ Thùy Hương | [slides] clarify the BOPLA definition and example on slide 38 |
| 182 | `662f236` | 01/12/2026 18:15 | Hồ Thùy Hương | [slides] replace "mã đối tượng" with the data id wording on slides 40 and 45 |
| 183 | `15b50c3` | 01/12/2026 22:47 | Nguyễn Thị Ánh Ngọc | feat(slides): rework the main slide path to 38 slides |
| 184 | `9ccdf1c` | 04/12/2026 21:45 | Hồ Thùy Hương | [demo] stop tracking the ZAP Desktop screenshots and keep them local |
| 185 | `f5967cb` | 04/12/2026 21:45 | Hồ Thùy Hương | [admin] add Hương week-11 note |
| 186 | `b77585b` | 04/12/2026 21:45 | Hồ Thùy Hương | [admin] add Hương week-11 prompt log |
| 187 | `aa02514` | 04/12/2026 21:45 | Hồ Thùy Hương | [admin] point Hương week-11 note at the renamed presentation deck |
| 188 | `c52ab8b` | 29/11/2026 15:19 | Trần Thanh An | [semgrep] add rules for ignored callback errors and the import without a transaction |
| 189 | `709786e` | 29/11/2026 15:19 | Trần Thanh An | [semgrep] add test cases for the two new A10 rules |
| 190 | `8bdd416` | 29/11/2026 15:19 | Trần Thanh An | [admin] add An week-11 prompt log |
| 191 | `adb4fab` | 04/12/2026 21:56 | Trần Thanh An | [semgrep] list the five custom rules in the scripts README |
| 192 | `e41f3ee` | 04/12/2026 21:56 | Trần Thanh An | [admin] update An week-11 prompt log |
| 193 | `3991a88` | 04/12/2026 21:56 | Trần Thanh An | [admin] add An week-11 note and Semgrep run output |
| 194 | `15a3cc3` | 04/12/2026 22:03 | Trần Thanh An | [admin] update An week-11 note |
| 195 | `754d3dd` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] set up week-11 workspace |
| 196 | `2b684a9` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-11 note and prompt log |
| 197 | `54e690a` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-11 evidence |
| 198 | `a973d2b` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] add the week-11 report and AI usage declaration |
| 199 | `bf7d1ba` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] export the week-11 files to PDF |

## 3. Merge (pull request) trong tuần W11

| Hash | Ngày | Người merge | Nội dung |
| --- | --- | --- | --- |
| `aa3eb3d` | 29/11/2026 09:52 | Nguyễn Thị Ánh Ngọc | Merge pull request #46 from angquoc/an/slides-injection |
| `d040dde` | 29/11/2026 09:55 | Nguyễn Thị Ánh Ngọc | Merge remote-tracking branch 'origin/main' into ngoc/slide-gvth |
| `c7df5b4` | 29/11/2026 10:11 | Nguyễn Thị Ánh Ngọc | Merge pull request #47 from angquoc/ngoc/slide-gvth |
| `95d5610` | 29/11/2026 10:16 | Nguyễn Thị Ánh Ngọc | Merge remote-tracking branch 'origin/main' into huong/w11 |
| `f0b1d00` | 29/11/2026 10:19 | Nguyễn Thị Ánh Ngọc | Merge pull request #48 from angquoc/huong/w11 |
| `586f208` | 01/12/2026 11:09 | Nguyễn Thị Ánh Ngọc | Merge pull request #49 from angquoc/ngoc/slide-khung-chung |
| `c9f3bb3` | 01/12/2026 14:42 | Hồ Thùy Hương | Merge remote-tracking branch 'origin/main' into huong/w11 |
| `29d9581` | 01/12/2026 22:55 | Nguyễn Thị Ánh Ngọc | Merge pull request #50 from angquoc/ngoc/slide-main-path |
| `515cef8` | 01/12/2026 23:37 | Hồ Thùy Hương | Merge remote-tracking branch 'origin/main' into huong/w11 |
| `6ed2d67` | 04/12/2026 21:49 | Nguyễn Thị Ánh Ngọc | Merge pull request #51 from angquoc/huong/w11 |
| `530dd15` | 04/12/2026 21:59 | Nguyễn Thị Ánh Ngọc | Merge pull request #52 from angquoc/an/w11 |
| `736ad12` | 04/12/2026 22:04 | Nguyễn Thị Ánh Ngọc | Merge pull request #53 from angquoc/an/w11-note |

## 4. Commit của từng thành viên từ đầu dự án (cũ đến mới)

### Trần Thanh An (23120017): 50 commit

| # | Hash | Ngày | Thành viên | Nội dung |
| --- | --- | --- | --- | --- |
| 1 | `8249259` | 15/10/2026 15:17 | Trần Thanh An | [vuln] add An's EShop vulnerability list (week 3 survey) |
| 2 | `2eae147` | 15/10/2026 17:07 | Trần Thanh An | [semgrep] add OWASP Top 10 scan output, triage and screenshots for EShop |
| 3 | `5796d5b` | 15/10/2026 17:07 | Trần Thanh An | [admin] add An week-4 note and AI prompt log |
| 4 | `17c1b03` | 23/10/2026 14:01 | Trần Thanh An | [A05] add SQLi + stored XSS PoC with AI-vs-real fix comparison |
| 5 | `0bb0406` | 23/10/2026 14:03 | Trần Thanh An | [A05] back fix claim with real before/after query output |
| 6 | `9f5a7b9` | 23/10/2026 14:06 | Trần Thanh An | [A05] correct XSS framing and harden PoC after review |
| 7 | `e37d73a` | 23/10/2026 14:58 | Trần Thanh An | [semgrep] add custom A05/A10 rules for EShop sinks |
| 8 | `de25d9c` | 23/10/2026 14:59 | Trần Thanh An | [semgrep] add custom-rule scan output and before/after triage |
| 9 | `3778c23` | 23/10/2026 14:59 | Trần Thanh An | [report] write A05/A10 sections, Semgrep install/scan, failure modes, refs |
| 10 | `8a86f64` | 23/10/2026 14:59 | Trần Thanh An | [slides] fill A05, A10 and results-matrix slides (EN+VI) |
| 11 | `675c1d2` | 23/10/2026 14:59 | Trần Thanh An | [admin] add An W05 note and prompt log |
| 12 | `5cedde3` | 23/10/2026 15:34 | Trần Thanh An | [A05] add stored XSS browser screenshot (real-app PoC evidence) |
| 13 | `ece46ca` | 23/10/2026 15:34 | Trần Thanh An | [admin] update W05 note and prompt log (XSS screenshot, prompts 4-5) |
| 14 | `2edba9f` | 23/10/2026 15:39 | Trần Thanh An | [admin] format W05 prompt log with timestamps (match W04 style) |
| 15 | `d4df6af` | 23/10/2026 15:44 | Trần Thanh An | [admin] expand W05 prompt log responses; fix admin App.jsx line 793->795 |
| 16 | `8c4d83b` | 23/10/2026 15:56 | Trần Thanh An | [admin] update W05 prompt log with prompts 6-7 |
| 17 | `493ec0d` | 23/10/2026 21:45 | Trần Thanh An | [semgrep] add data-driven rule tests for custom rules (semgrep --test) |
| 18 | `5ef36dc` | 30/10/2026 11:14 | Trần Thanh An | [report] fix P5 DOI and CVE-2024-4439 CWE; correct test run hints |
| 19 | `70c5981` | 30/10/2026 11:14 | Trần Thanh An | [admin] add An week-6 note and prompt log |
| 20 | `119b0a3` | 30/10/2026 17:44 | Trần Thanh An | [admin] regenerate An W06 prompt log verbatim from session log |
| 21 | `929a484` | 13/11/2026 17:27 | Trần Thanh An | [admin] add An week-8 note, prompt log, paper notes and slide review |
| 22 | `52f181b` | 13/11/2026 20:13 | Trần Thanh An | [admin] review An's parts of the new 46-slide deck and the renamed video script |
| 23 | `1cddda5` | 13/11/2026 20:13 | Trần Thanh An | [admin] update An week-8 note with the recorded clips and the new review |
| 24 | `4c76ae1` | 13/11/2026 20:13 | Trần Thanh An | [admin] update An week-8 prompt log |
| 25 | `09a1add` | 13/11/2026 20:20 | Trần Thanh An | [admin] drop the unfinished-work section from An week-8 note |
| 26 | `d92ca2a` | 13/11/2026 20:20 | Trần Thanh An | [admin] update An week-8 prompt log |
| 27 | `8bb2d55` | 20/11/2026 15:59 | Trần Thanh An | [report] align the Semgrep, A05 and A10 sections of the User_Guide with the final deck |
| 28 | `10098c0` | 20/11/2026 15:59 | Trần Thanh An | [admin] add An User_Guide review for week 9 |
| 29 | `27cc8d4` | 20/11/2026 15:59 | Trần Thanh An | [admin] add An week-9 note |
| 30 | `5007407` | 20/11/2026 15:59 | Trần Thanh An | [admin] add An week-9 prompt log |
| 31 | `52b8315` | 20/11/2026 16:03 | Trần Thanh An | [admin] update An week-9 prompt log |
| 32 | `41d5351` | 27/11/2026 18:14 | Trần Thanh An | [admin] add An week-10 note |
| 33 | `9b7d0cb` | 27/11/2026 18:14 | Trần Thanh An | [admin] add An week-10 prompt log |
| 34 | `1834922` | 27/11/2026 18:14 | Trần Thanh An | [admin] add An week-10 video timeline and subtitles |
| 35 | `373d1cd` | 27/11/2026 18:14 | Trần Thanh An | [admin] add slide feedback to An week-10 note |
| 36 | `470dbfd` | 27/11/2026 18:29 | Trần Thanh An | [admin] add An week-10 video timeline and subtitles |
| 37 | `ab3c2b6` | 27/11/2026 18:30 | Trần Thanh An | [admin] update An week-10 prompt log |
| 38 | `e0a70a5` | 28/11/2026 23:09 | Trần Thanh An | [slides] define SQL injection and XSS with EShop examples on slides 16-18 of the backup deck |
| 39 | `efdc519` | 28/11/2026 23:09 | Trần Thanh An | [slides] move the Injection approach before the tool choice and add worked examples on slides 19-23 of the backup deck |
| 40 | `7effd00` | 28/11/2026 23:09 | Trần Thanh An | [slides] add the tester output slide and name papers P1 and P10 on slides 24-26 of the backup deck |
| 41 | `0fd152d` | 28/11/2026 23:09 | Trần Thanh An | [slides] explain built-in rules, rule structure and rule tests on slides 27-37 of the backup deck |
| 42 | `f62d954` | 28/11/2026 23:09 | Trần Thanh An | [slides] add PoC and fix evidence to the Injection results and the A10 slide of the backup deck |
| 43 | `f055d6e` | 28/11/2026 23:09 | Trần Thanh An | [slides] re-export the backup deck to PDF and PPTX |
| 44 | `c52ab8b` | 29/11/2026 15:19 | Trần Thanh An | [semgrep] add rules for ignored callback errors and the import without a transaction |
| 45 | `709786e` | 29/11/2026 15:19 | Trần Thanh An | [semgrep] add test cases for the two new A10 rules |
| 46 | `8bdd416` | 29/11/2026 15:19 | Trần Thanh An | [admin] add An week-11 prompt log |
| 47 | `adb4fab` | 04/12/2026 21:56 | Trần Thanh An | [semgrep] list the five custom rules in the scripts README |
| 48 | `e41f3ee` | 04/12/2026 21:56 | Trần Thanh An | [admin] update An week-11 prompt log |
| 49 | `3991a88` | 04/12/2026 21:56 | Trần Thanh An | [admin] add An week-11 note and Semgrep run output |
| 50 | `15a3cc3` | 04/12/2026 22:03 | Trần Thanh An | [admin] update An week-11 note |

### Hồ Thùy Hương (23120046): 459 commit

| # | Hash | Ngày | Thành viên | Nội dung |
| --- | --- | --- | --- | --- |
| 1 | `7ddfa82` | 16/10/2026 02:00 | Hồ Thùy Hương | [vuln] add Huong's part of EShop vulnerability list (SQLi, XSS, hardcoded secret, plaintext password) |
| 2 | `40fbd23` | 16/10/2026 02:23 | Hồ Thùy Hương | [zap] add ZAP baseline scan output, A01 triage and screenshots for EShop |
| 3 | `5cf0cf6` | 16/10/2026 02:24 | Hồ Thùy Hương | [admin] add Huong week-4 note and AI prompt log |
| 4 | `39e04da` | 16/10/2026 13:47 | Hồ Thùy Hương | [admin] update Huong week-4 AI prompt log |
| 5 | `955f4f3` | 16/10/2026 14:22 | Hồ Thùy Hương | [admin] trim Huong week-4 prompt log to task-related prompts |
| 6 | `d77b0c0` | 16/10/2026 13:03 | Hồ Thùy Hương | [zap] add A01 access-control automation plan, custom passive rule and fix patch |
| 7 | `d9b6d2d` | 16/10/2026 13:03 | Hồ Thùy Hương | [report] write EShop setup, ZAP install/baseline/advanced and A01 sections (huong) |
| 8 | `846af76` | 16/10/2026 14:12 | Hồ Thùy Hương | [slides] fill A01 slide (EN + VI) and ZAP rows of the Record/Data-driven/Checkpoints table (huong) |
| 9 | `09c5f78` | 16/10/2026 14:12 | Hồ Thùy Hương | [report] fix audit frame to 7 steps in README and bump User_Guide date |
| 10 | `332e8df` | 23/10/2026 12:56 | Hồ Thùy Hương | [zap] add data-driven BOLA job that reads order ids and expected codes from a CSV |
| 11 | `8372357` | 23/10/2026 12:56 | Hồ Thùy Hương | [zap] rerun A01 plan before and after fix with the data-driven BOLA rows |
| 12 | `8a2f02e` | 23/10/2026 12:57 | Hồ Thùy Hương | [report] document the data-driven BOLA job and its before/after results in ZAP sections (huong) |
| 13 | `42b3a4d` | 23/10/2026 12:57 | Hồ Thùy Hương | [slides] add data-driven BOLA result to the A01 slide (EN + VI) (huong) |
| 14 | `92d14d6` | 23/10/2026 13:20 | Hồ Thùy Hương | [admin] add Huong week-5 AI prompt log (Prompt001-Prompt005) |
| 15 | `599b85c` | 23/10/2026 17:25 | Hồ Thùy Hương | [demo] add per-member video recording script (huong) |
| 16 | `905128c` | 23/10/2026 22:34 | Hồ Thùy Hương | [demo] add Remotion source, scene plan and narration script of the T09 demo video (huong) |
| 17 | `e6a62f6` | 23/10/2026 22:35 | Hồ Thùy Hương | [admin] update Huong week-5 AI prompt log (Prompt006-Prompt032) |
| 18 | `7d86111` | 23/10/2026 22:52 | Hồ Thùy Hương | [admin] add Huong week-5 note |
| 19 | `827d2af` | 30/10/2026 18:18 | Hồ Thùy Hương | [admin] add Huong week-6 note |
| 20 | `a44593b` | 30/10/2026 18:19 | Hồ Thùy Hương | [admin] add Huong week-6 prompt log (no AI use) |
| 21 | `c2915e9` | 06/11/2026 02:20 | Hồ Thùy Hương | [demo] record that An and Ngoc reviewed their narration |
| 22 | `a5623c7` | 06/11/2026 02:20 | Hồ Thùy Hương | [admin] add Huong week-7 note |
| 23 | `4436839` | 06/11/2026 02:20 | Hồ Thùy Hương | [admin] add Huong week-7 prompt log |
| 24 | `35ac3e2` | 06/11/2026 02:25 | Hồ Thùy Hương | [admin] complete Prompt007 and log Prompt008 in Huong week-7 prompt log |
| 25 | `3f73b0d` | 06/11/2026 20:13 | Hồ Thùy Hương | [admin] log Prompt008-Prompt011 in Huong week-7 prompt log |
| 26 | `5a7e73a` | 06/11/2026 20:13 | Hồ Thùy Hương | [admin] note the A01 paper comparison in Huong week-7 note |
| 27 | `8f4dbb5` | 13/11/2026 07:02 | Hồ Thùy Hương | [demo] add the final video script: 19 videos split by member |
| 28 | `86851f3` | 13/11/2026 07:17 | Hồ Thùy Hương | [demo] reword the video script conventions and the review note |
| 29 | `de1752d` | 13/11/2026 07:20 | Hồ Thùy Hương | [demo] translate the member sections of the video script to Vietnamese |
| 30 | `411d14b` | 13/11/2026 07:21 | Hồ Thùy Hương | [admin] add Huong week-8 prompt log |
| 31 | `3b4d7dc` | 13/11/2026 07:21 | Hồ Thùy Hương | [admin] add Huong week-8 note |
| 32 | `561f077` | 13/11/2026 18:32 | Hồ Thùy Hương | [demo] reword the ZAP concepts summary |
| 33 | `05dc7a5` | 13/11/2026 18:35 | Hồ Thùy Hương | [demo] fill the theory gaps in the concept videos and add a playlist summary |
| 34 | `410f87a` | 13/11/2026 18:36 | Hồ Thùy Hương | [demo] add a why-this-tool opening video for Semgrep, ZAP and AI |
| 35 | `022dfa6` | 13/11/2026 18:37 | Hồ Thùy Hương | [demo] add live demo notes so the script also serves the in-class demo |
| 36 | `c368038` | 13/11/2026 18:41 | Hồ Thùy Hương | [demo] make Demo_Videos the single list of every video and raw clip link |
| 37 | `83eb7bf` | 13/11/2026 18:42 | Hồ Thùy Hương | [demo] record the Lần 2 clips as reused footage in the video tracking table |
| 38 | `cbebd91` | 13/11/2026 18:42 | Hồ Thùy Hương | [admin] update Huong week-8 note with the script additions and the reused clips |
| 39 | `0ee6dac` | 13/11/2026 18:42 | Hồ Thùy Hương | [admin] log Huong week-8 prompts 007 to 010 |
| 40 | `34edd44` | 13/11/2026 18:50 | Hồ Thùy Hương | [demo] add notes for members and drop the fixed demo timings |
| 41 | `52fb56e` | 13/11/2026 18:50 | Hồ Thùy Hương | [demo] revert the playlist and Drive link list in Demo_Videos |
| 42 | `1aa109c` | 13/11/2026 18:50 | Hồ Thùy Hương | [admin] align Huong week-8 note with the member notes and unchanged video links |
| 43 | `9a866e8` | 13/11/2026 18:51 | Hồ Thùy Hương | [admin] log Huong week-8 prompt 011 and complete prompt 010 |
| 44 | `dd43bfc` | 13/11/2026 18:54 | Hồ Thùy Hương | [demo] rename demo files to lowercase English names and update their links |
| 45 | `e0712a8` | 13/11/2026 18:54 | Hồ Thùy Hương | [admin] point Huong week-8 note to the renamed demo files |
| 46 | `45b0dfc` | 13/11/2026 18:57 | Hồ Thùy Hương | [demo] merge Ngoc's theory and clip notes into the round-2 recording script |
| 47 | `390770a` | 13/11/2026 18:57 | Hồ Thùy Hương | [admin] add the merged theory file and the script PR to Huong week-8 note |
| 48 | `885b9e9` | 13/11/2026 18:57 | Hồ Thùy Hương | [admin] log Huong week-8 prompts 012 and 013 |
| 49 | `fa6bb9d` | 13/11/2026 19:06 | Hồ Thùy Hương | [demo] apply An's review of the Semgrep narration |
| 50 | `a80c6c7` | 13/11/2026 19:22 | Hồ Thùy Hương | [admin] add Huong review of the ZAP and A01 slide chapters |
| 51 | `405b77b` | 13/11/2026 19:22 | Hồ Thùy Hương | [admin] add the slide review to Huong week-8 note |
| 52 | `1606516` | 13/11/2026 19:22 | Hồ Thùy Hương | [admin] log Huong week-8 prompts 014 to 018 |
| 53 | `6352490` | 13/11/2026 19:50 | Hồ Thùy Hương | [demo] align the video script with the new 46-slide deck |
| 54 | `08b083e` | 13/11/2026 19:54 | Hồ Thùy Hương | [admin] rewrite Huong slide review for the new 46-slide deck |
| 55 | `30a8bd7` | 13/11/2026 19:54 | Hồ Thùy Hương | [admin] add the deck update to Huong week-8 note |
| 56 | `a9b95bc` | 13/11/2026 19:54 | Hồ Thùy Hương | [admin] log Huong week-8 prompts 019 to 022 |
| 57 | `e292950` | 20/11/2026 15:18 | Hồ Thùy Hương | [report] align the ZAP and A01 sections of the User_Guide with the final deck |
| 58 | `ca45271` | 20/11/2026 15:19 | Hồ Thùy Hương | [admin] add Huong User_Guide review for week 9 |
| 59 | `38e0297` | 20/11/2026 15:19 | Hồ Thùy Hương | [admin] add Huong week-9 note and prompt log |
| 60 | `d4ad611` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] add the Vietnamese HTML deck drafted with Claude Code |
| 61 | `9622811` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] use a muted navy as the accent color of the HTML deck |
| 62 | `dc131c1` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] keep 0.5 cm between the content and the header and footer |
| 63 | `9e0ca1f` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] set the HTML deck in the Latin Modern font |
| 64 | `914e98e` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] rebuild the deck around a new storyline |
| 65 | `efc8ac8` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] show each vulnerability as short steps and move details to the notes |
| 66 | `88976a7` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] summarize every step of the Semgrep demos |
| 67 | `8669504` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] summarize every step of the OWASP ZAP demos |
| 68 | `50c95b0` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] summarize every step of the AI demos |
| 69 | `079617f` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] show Record & Playback, Data-driven and Checkpoints for each tool |
| 70 | `58d010b` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] list the demo videos with a summary of each part |
| 71 | `706baf4` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] cite the sources and papers about A05 on its slide |
| 72 | `05b4644` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] cite the sources and papers about A10 on its slide |
| 73 | `e09d342` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] cite the sources and papers about A01 on its slide |
| 74 | `670812b` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] cite the sources and papers about A06 on its slide |
| 75 | `b69034f` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] cite the sources and papers about A09 on its slide |
| 76 | `96a3887` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] cite the sources and papers about SSRF on its slide |
| 77 | `195348d` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] cite OWASP, NIST and the tool documentation |
| 78 | `5262b19` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] mask the student ID and token in the XSS screenshot |
| 79 | `f6f15d6` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] mark the main slides and add a key to show only them |
| 80 | `57dd098` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] widen the gap between the header line and the slide title |
| 81 | `f450439` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] rewrite the content around three real flaws found on EShop |
| 82 | `8cb9087` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] introduce EShop, the goals of the talk and how to apply it |
| 83 | `3261019` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] add a glossary of the terms used in the talk |
| 84 | `648a338` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] explain the three tools with an everyday comparison |
| 85 | `ea15cc2` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] explain the process and the triage labels with EShop examples |
| 86 | `58d1f58` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] explain why each tool misses the flaws |
| 87 | `6f92df7` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] add the best practices the group drew from using Semgrep |
| 88 | `45955c5` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] add the best practices the group drew from using OWASP ZAP |
| 89 | `f84d9b5` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] add the best practices the group drew from using AI |
| 90 | `4a63928` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] add the best practices the group drew from using all tools |
| 91 | `292cd15` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] list the vulnerability pages at the end of the deck |
| 92 | `b2a8a65` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] list the research papers at the end of the deck |
| 93 | `b57ddbd` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] list the tool documentation and standards at the end of the deck |
| 94 | `7a6d154` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] name the topic and the tools on the cover |
| 95 | `a739001` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] drop the member names from the cover |
| 96 | `4607ea0` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] move the course name to the footer and center the cover |
| 97 | `1c89cea` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] remove the second slide |
| 98 | `6f9eb3d` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] link the sources on the opening slide of the search box flaw |
| 99 | `28c341c` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] link the sources on the opening slide of the access control flaw |
| 100 | `de45332` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] link the sources on the opening slide of the one-dong order flaw |
| 101 | `de6a96f` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] link the sources on the opening slide of the A10, A09 and SSRF part |
| 102 | `7a03d35` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] explain what Semgrep is for and why the group chose it |
| 103 | `e56f2e1` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] explain what OWASP ZAP is for and why the group chose it |
| 104 | `79fe864` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] explain what AI is for and why the group chose it |
| 105 | `7f5d4a2` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] keep only the commands in the Semgrep install steps |
| 106 | `27e9bc5` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] reword the custom rule slide title |
| 107 | `8bf872d` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] show the commands under the Semgrep demo steps |
| 108 | `2fb7830` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] show the commands under the OWASP ZAP demo steps |
| 109 | `262a3f2` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] show the input files and commands under the AI demo steps |
| 110 | `a412ed2` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] show the commands under the A10, A09 and SSRF steps |
| 111 | `46a8a72` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] enlarge the commands and fit them to the slide |
| 112 | `3582415` | 24/11/2026 00:51 | Hồ Thùy Hương | [slides] call the three cases "lỗ hổng" instead of "vụ" |
| 113 | `d945a95` | 24/11/2026 00:51 | Hồ Thùy Hương | [slides] name the Claude Opus 5.5 model on the opening slide of the third flaw |
| 114 | `77dc30d` | 24/11/2026 00:51 | Hồ Thùy Hương | [slides] rename the unclear A10, A09 and SSRF section |
| 115 | `982c060` | 24/11/2026 00:51 | Hồ Thùy Hương | [slides] rename the headers of the A10, A09 and SSRF slides |
| 116 | `d7581f4` | 24/11/2026 00:51 | Hồ Thùy Hương | [slides] reword the title of the tool comparison slide |
| 117 | `ce8c3c0` | 24/11/2026 00:51 | Hồ Thùy Hương | [slides] split the note under the tool comparison table into two lines |
| 118 | `15c8f11` | 24/11/2026 00:52 | Hồ Thùy Hương | [slides] remove the team and AI declaration slide |
| 119 | `20ab6da` | 24/11/2026 00:54 | Hồ Thùy Hương | [slides] rename the vulnerability reference slide |
| 120 | `52f681c` | 24/11/2026 00:54 | Hồ Thùy Hương | [slides] rename the research paper slides |
| 121 | `03ebafe` | 24/11/2026 00:56 | Hồ Thùy Hương | [slides] remove the prevention column from the vulnerability reference table |
| 122 | `b9c1b28` | 24/11/2026 00:57 | Hồ Thùy Hương | [slides] fit the vulnerability reference table inside the slide |
| 123 | `40ef6a6` | 24/11/2026 01:00 | Hồ Thùy Hương | [slides] add an AI disclosure line to the reference slide |
| 124 | `b0f0410` | 24/11/2026 01:00 | Hồ Thùy Hương | [slides] rename the opening slide of the wrap-up |
| 125 | `666081a` | 24/11/2026 01:08 | Hồ Thùy Hương | [slides] spell out PoC in the glossary |
| 126 | `28678f3` | 24/11/2026 01:10 | Hồ Thùy Hương | [slides] rename the glossary slide |
| 127 | `9a2afd8` | 24/11/2026 01:10 | Hồ Thùy Hương | [slides] remove the slide on the parts of EShop |
| 128 | `8e9d6ee` | 24/11/2026 01:15 | Hồ Thùy Hương | [slides] show the OWASP Top 10 grid with the items of the group after the cover |
| 129 | `db208fe` | 24/11/2026 01:21 | Hồ Thùy Hương | [slides] export the HTML deck to PDF |
| 130 | `7b8c0a3` | 24/11/2026 01:21 | Hồ Thùy Hương | [slides] export the HTML deck to PPTX |
| 131 | `ce91985` | 24/11/2026 01:22 | Hồ Thùy Hương | [slides] remove the main slide label from the footer |
| 132 | `75a4ffb` | 24/11/2026 01:22 | Hồ Thùy Hương | [slides] align the course name on the cover to the left |
| 133 | `23535b9` | 24/11/2026 01:22 | Hồ Thùy Hương | [slides] remove the roadmap line from the goals slide |
| 134 | `b9bae3c` | 24/11/2026 01:22 | Hồ Thùy Hương | [slides] reword the last line of the tool comparison with a house |
| 135 | `a5ce5dc` | 24/11/2026 01:24 | Hồ Thùy Hương | [slides] remove the last line of the slide on why Semgrep was chosen |
| 136 | `1462bfd` | 24/11/2026 01:30 | Hồ Thùy Hương | [slides] show the Semgrep output that reports the search box flaw |
| 137 | `334f24f` | 24/11/2026 01:31 | Hồ Thùy Hương | [slides] show the AI output that reports the one-dong order flaw |
| 138 | `491381c` | 24/11/2026 01:31 | Hồ Thùy Hương | [slides] rename the fact column of the Semgrep limits table |
| 139 | `71e253f` | 24/11/2026 01:32 | Hồ Thùy Hương | [slides] remove the last line of the slide on why OWASP ZAP was chosen |
| 140 | `dbc6fc0` | 24/11/2026 01:36 | Hồ Thùy Hương | [slides] remove the run comparison from the reasons for choosing Claude |
| 141 | `e2d7713` | 24/11/2026 01:36 | Hồ Thùy Hương | [slides] remove the note about the run comparison from slide 41 |
| 142 | `74aadb5` | 24/11/2026 01:45 | Hồ Thùy Hương | [slides] state on slide 53 that SSRF was not found on EShop |
| 143 | `f1970a1` | 24/11/2026 01:45 | Hồ Thùy Hương | [slides] name the tool used for A10, A09 and SSRF on their opening slide |
| 144 | `de07767` | 24/11/2026 01:45 | Hồ Thùy Hương | [slides] name the tool in the headers of the A10, A09 and SSRF slides |
| 145 | `c88ed8d` | 24/11/2026 01:45 | Hồ Thùy Hương | [slides] remove the slide on applying the steps to another project |
| 146 | `77e3e2a` | 24/11/2026 02:05 | Hồ Thùy Hương | [slides] open the second flaw with its class instead of the result |
| 147 | `89da0bc` | 24/11/2026 02:05 | Hồ Thùy Hương | [slides] move the access control results after the ZAP evidence |
| 148 | `874b0b5` | 24/11/2026 02:05 | Hồ Thùy Hương | [slides] explain what an access control flaw is and what to ask |
| 149 | `25a9f2c` | 24/11/2026 02:05 | Hồ Thùy Hương | [slides] show where the sign of an access control flaw is |
| 150 | `e5cf119` | 24/11/2026 02:05 | Hồ Thùy Hương | [slides] compare the three tools for access control flaws |
| 151 | `45e9d01` | 24/11/2026 02:06 | Hồ Thùy Hương | [slides] show where to look for access control flaws on EShop |
| 152 | `93370ab` | 24/11/2026 02:13 | Hồ Thùy Hương | [slides] remove the last line of the slide comparing the tools |
| 153 | `09d4f7e` | 24/11/2026 02:13 | Hồ Thùy Hương | [slides] derive the criteria for an access control testing tool from OWASP and papers |
| 154 | `e93b940` | 24/11/2026 02:13 | Hồ Thùy Hương | [slides] compare candidate tools with the criteria and derive the choice |
| 155 | `027ef4a` | 24/11/2026 02:14 | Hồ Thùy Hương | [slides] remove the slide on why OWASP ZAP was chosen |
| 156 | `4361a3d` | 24/11/2026 02:14 | Hồ Thùy Hương | [slides] add the OWASP testing guide to the references |
| 157 | `4222497` | 24/11/2026 02:19 | Hồ Thùy Hương | [slides] explain the paper marks under the tool criteria |
| 158 | `40e6d16` | 24/11/2026 02:22 | Hồ Thùy Hương | [slides] rename the slide on where to look on EShop |
| 159 | `21cb3d7` | 24/11/2026 02:22 | Hồ Thùy Hương | [slides] show the expected answer of each route on its own slide |
| 160 | `61584ac` | 24/11/2026 02:22 | Hồ Thùy Hương | [slides] explain why the search starts from the list of routes |
| 161 | `8fdbd7e` | 24/11/2026 02:22 | Hồ Thùy Hương | [slides] show how the 31 routes are narrowed down |
| 162 | `a29d0d2` | 24/11/2026 02:23 | Hồ Thùy Hương | [slides] add the OWASP entry point test to the references |
| 163 | `2667830` | 24/11/2026 02:23 | Hồ Thùy Hương | [slides] use the deck link style on the reason lists |
| 164 | `37bfa4c` | 24/11/2026 02:23 | Hồ Thùy Hương | [slides] drop the lone step number on the starting point slide |
| 165 | `d3e52a4` | 24/11/2026 02:25 | Hồ Thùy Hương | [slides] remove the last line of the expected answer slide |
| 166 | `7eecd38` | 24/11/2026 02:33 | Hồ Thùy Hương | [slides] open the first flaw with its class instead of the result |
| 167 | `93f7631` | 24/11/2026 02:33 | Hồ Thùy Hương | [slides] move the injection results after the proof of concept |
| 168 | `5368db2` | 24/11/2026 02:33 | Hồ Thùy Hương | [slides] explain what injection is and what to ask |
| 169 | `7de145e` | 24/11/2026 02:33 | Hồ Thùy Hương | [slides] show where the sign of an injection flaw is |
| 170 | `77ede94` | 24/11/2026 02:34 | Hồ Thùy Hương | [slides] add the injection sources to the references |
| 171 | `2f0ae32` | 24/11/2026 02:34 | Hồ Thùy Hương | [slides] derive the criteria of an injection tool from OWASP and papers |
| 172 | `5418c1e` | 24/11/2026 02:34 | Hồ Thùy Hương | [slides] derive the tool for injection from several candidates |
| 173 | `223e0a7` | 24/11/2026 02:35 | Hồ Thùy Hương | [slides] remove the Semgrep purpose slide |
| 174 | `c04ca25` | 24/11/2026 02:35 | Hồ Thùy Hương | [slides] explain why the injection search starts where data enters a command |
| 175 | `124c10f` | 24/11/2026 02:35 | Hồ Thùy Hương | [slides] narrow down the places to review for injection |
| 176 | `2f373fd` | 24/11/2026 02:35 | Hồ Thùy Hương | [slides] show the correct code for each place to review |
| 177 | `8a519fb` | 24/11/2026 02:36 | Hồ Thùy Hương | [slides] fix the text size and lone line breaks on the injection slides |
| 178 | `98fb2d2` | 24/11/2026 02:37 | Hồ Thùy Hương | [slides] open the third flaw with its class instead of the result |
| 179 | `390d4ec` | 24/11/2026 02:37 | Hồ Thùy Hương | [slides] move the 1 dong order result after the AI output |
| 180 | `68c6de3` | 24/11/2026 02:37 | Hồ Thùy Hương | [slides] explain what a business logic flaw is and what to ask |
| 181 | `6965f34` | 24/11/2026 02:37 | Hồ Thùy Hương | [slides] use the requirement and code slide as the sign of a business logic flaw |
| 182 | `4bf82a2` | 24/11/2026 02:37 | Hồ Thùy Hương | [slides] add the business logic sources to the references |
| 183 | `3bc4088` | 24/11/2026 02:38 | Hồ Thùy Hương | [slides] derive the criteria of a business logic tool from OWASP and papers |
| 184 | `7a4bd59` | 24/11/2026 02:38 | Hồ Thùy Hương | [slides] derive the tool for business logic flaws from several candidates |
| 185 | `efc342b` | 24/11/2026 02:38 | Hồ Thùy Hương | [slides] remove the AI purpose slide |
| 186 | `cc00458` | 24/11/2026 02:39 | Hồ Thùy Hương | [slides] explain why the business logic search starts from the requirements |
| 187 | `bb4f846` | 24/11/2026 02:39 | Hồ Thùy Hương | [slides] narrow down the requirements to compare with the code |
| 188 | `0db0596` | 24/11/2026 02:39 | Hồ Thùy Hương | [slides] state the expected server behavior for each requirement |
| 189 | `5a50fd4` | 24/11/2026 02:39 | Hồ Thùy Hương | [slides] keep only what the sources state in the business logic tool table |
| 190 | `5fa39aa` | 24/11/2026 02:40 | Hồ Thùy Hương | [slides] fix lone line breaks and the paper footnote on the business logic slides |
| 191 | `26ecdff` | 24/11/2026 03:13 | Hồ Thùy Hương | [slides] remove the last line of the injection tool choice slide |
| 192 | `d2c2cc1` | 24/11/2026 03:13 | Hồ Thùy Hương | [slides] remove the last line of the business logic tool choice slide |
| 193 | `002f8ed` | 24/11/2026 03:16 | Hồ Thùy Hương | [slides] export the updated HTML deck to PDF |
| 194 | `b5cf1dc` | 24/11/2026 03:16 | Hồ Thùy Hương | [slides] export the updated HTML deck to PPTX |
| 195 | `355cbc9` | 24/11/2026 03:24 | Hồ Thùy Hương | [demo] add ZAP demo clips with burned-in step subtitles to W10 |
| 196 | `7da3c17` | 24/11/2026 03:31 | Hồ Thùy Hương | [demo] match the ZAP clip subtitles to the highlighted lines in d03, d05-2 and d08-3 |
| 197 | `6d09e82` | 24/11/2026 03:32 | Hồ Thùy Hương | [demo] remove the editing notes from the d01-3 and d02 subtitles |
| 198 | `db40f65` | 24/11/2026 14:39 | Hồ Thùy Hương | [slides] replace the triage sprint on slide 80 with the class quiz |
| 199 | `9509bde` | 24/11/2026 14:39 | Hồ Thùy Hương | [slides] rename the activity to quiz on the summary slide and in the label notes |
| 200 | `1eeda60` | 24/11/2026 14:39 | Hồ Thùy Hương | [slides] move the unofficial decks to draft |
| 201 | `0d88962` | 24/11/2026 14:40 | Hồ Thùy Hương | [slides] export the deck with the quiz slide to PDF |
| 202 | `a8a53d3` | 24/11/2026 14:40 | Hồ Thùy Hương | [slides] export the deck with the quiz slide to PPTX |
| 203 | `e6bbefe` | 24/11/2026 14:40 | Hồ Thùy Hương | [slides] describe the current deck and the draft folder in the slides readme |
| 204 | `2e7b231` | 24/11/2026 14:43 | Hồ Thùy Hương | [slides] remove the quiz topic list from slide 80 |
| 205 | `6b4c3f6` | 24/11/2026 14:43 | Hồ Thùy Hương | [slides] rename the folder of the unofficial decks from draft to archive |
| 206 | `517e245` | 24/11/2026 14:43 | Hồ Thùy Hương | [slides] rewrite section 5.6 of the presentation script for the class quiz |
| 207 | `7e3ba0a` | 24/11/2026 14:44 | Hồ Thùy Hương | [slides] export the deck with the shorter quiz slide to PDF |
| 208 | `88f4a99` | 24/11/2026 14:44 | Hồ Thùy Hương | [slides] export the deck with the shorter quiz slide to PPTX |
| 209 | `ab25b3d` | 24/11/2026 14:50 | Hồ Thùy Hương | [slides] move semgrep --test to the data-driven step on slide 23 |
| 210 | `31cf10f` | 24/11/2026 14:50 | Hồ Thùy Hương | [slides] use --error as the Semgrep checkpoint on slide 23 |
| 211 | `ce2ed2a` | 24/11/2026 14:50 | Hồ Thùy Hương | [slides] remove the last line of slide 23 |
| 212 | `1a0c744` | 24/11/2026 14:50 | Hồ Thùy Hương | [slides] export the deck with the updated slide 23 to PDF |
| 213 | `0e03bbe` | 24/11/2026 14:50 | Hồ Thùy Hương | [slides] export the deck with the updated slide 23 to PPTX |
| 214 | `5e82991` | 24/11/2026 14:52 | Hồ Thùy Hương | [demo] mark the Semgrep checkpoint item of the video script as settled |
| 215 | `f12303c` | 24/11/2026 18:44 | Hồ Thùy Hương | [demo] add the assembled ZAP demo video to W10 |
| 216 | `93657af` | 24/11/2026 18:58 | Hồ Thùy Hương | [slides] add the YouTube playlist link to the demo video slides |
| 217 | `d26047f` | 24/11/2026 18:58 | Hồ Thùy Hương | [slides] merge the three demo video slides into one |
| 218 | `8abdfbe` | 24/11/2026 18:58 | Hồ Thùy Hương | [slides] shorten the title of the demo video slide |
| 219 | `6981479` | 24/11/2026 18:58 | Hồ Thùy Hương | [slides] remove the limitation row from the demo video slide |
| 220 | `ff21a22` | 24/11/2026 18:59 | Hồ Thùy Hương | [slides] export the deck with the merged demo video slide to PDF |
| 221 | `c145f85` | 24/11/2026 18:59 | Hồ Thùy Hương | [slides] export the deck with the merged demo video slide to PPTX |
| 222 | `9e39955` | 24/11/2026 19:03 | Hồ Thùy Hương | [demo] remove the ZAP demo videos from W10 |
| 223 | `0366e8a` | 25/11/2026 08:12 | Hồ Thùy Hương | [slides] add the theory video summary to the video slide |
| 224 | `6b77920` | 25/11/2026 08:12 | Hồ Thùy Hương | [slides] rename the video slide to the playlist of theory and demo videos |
| 225 | `8df15cb` | 25/11/2026 08:12 | Hồ Thùy Hương | [slides] use the term test case on the video slide |
| 226 | `d46172b` | 26/11/2026 22:26 | Hồ Thùy Hương | [slides] show the server.js code of lines 344 and 494 as an image on slide 32 |
| 227 | `98705a6` | 26/11/2026 22:26 | Hồ Thùy Hương | [slides] use the same code image on slide 39 of the backup deck |
| 228 | `abc9cfb` | 26/11/2026 22:26 | Hồ Thùy Hương | [slides] export the deck with the code image on slide 32 to PDF |
| 229 | `076e739` | 26/11/2026 22:26 | Hồ Thùy Hương | [slides] export the deck with the code image on slide 32 to PPTX |
| 230 | `04aca4d` | 26/11/2026 22:27 | Hồ Thùy Hương | [slides] export the backup deck with the code image on slide 39 to PDF |
| 231 | `7ade0a6` | 26/11/2026 22:27 | Hồ Thùy Hương | [slides] export the backup deck with the code image on slide 39 to PPTX |
| 232 | `6578893` | 26/11/2026 22:34 | Hồ Thùy Hương | [slides] move the style of the video tables into the page style |
| 233 | `01b1383` | 26/11/2026 22:34 | Hồ Thùy Hương | [slides] export the deck with the playlist video slide to PDF |
| 234 | `843da94` | 26/11/2026 22:34 | Hồ Thùy Hương | [slides] export the deck with the playlist video slide to PPTX |
| 235 | `06c4426` | 26/11/2026 22:58 | Hồ Thùy Hương | [slides] draw the baseline scan and its two parts on slide 41 |
| 236 | `325b44d` | 26/11/2026 22:58 | Hồ Thùy Hương | [slides] use the same baseline diagram on slide 48 of the backup deck |
| 237 | `a6041ab` | 26/11/2026 22:58 | Hồ Thùy Hương | [slides] export the deck with the baseline diagram on slide 41 to PDF |
| 238 | `ab6b82f` | 26/11/2026 22:58 | Hồ Thùy Hương | [slides] export the deck with the baseline diagram on slide 41 to PPTX |
| 239 | `4847e88` | 26/11/2026 22:58 | Hồ Thùy Hương | [slides] export the backup deck with the baseline diagram on slide 48 to PDF |
| 240 | `8c6fe41` | 26/11/2026 22:58 | Hồ Thùy Hương | [slides] export the backup deck with the baseline diagram on slide 48 to PPTX |
| 241 | `e5b6d90` | 26/11/2026 22:59 | Hồ Thùy Hương | [slides] draw the baseline diagram connectors as shapes on slide 41 |
| 242 | `262ca34` | 26/11/2026 22:59 | Hồ Thùy Hương | [slides] draw the baseline diagram connectors as shapes on slide 48 of the backup deck |
| 243 | `44b550e` | 26/11/2026 22:59 | Hồ Thùy Hương | [slides] export the deck with the baseline diagram connectors to PDF |
| 244 | `01d735e` | 26/11/2026 22:59 | Hồ Thùy Hương | [slides] export the deck with the baseline diagram connectors to PPTX |
| 245 | `4e28741` | 26/11/2026 22:59 | Hồ Thùy Hương | [slides] export the backup deck with the baseline diagram connectors to PDF |
| 246 | `90d8776` | 26/11/2026 23:00 | Hồ Thùy Hương | [slides] export the backup deck with the baseline diagram connectors to PPTX |
| 247 | `187cb7d` | 26/11/2026 23:09 | Hồ Thùy Hương | [slides] move the three API listing slides after the baseline analysis |
| 248 | `11687ba` | 26/11/2026 23:09 | Hồ Thùy Hương | [slides] move the three API listing slides after the baseline analysis in the backup deck |
| 249 | `ed7db3d` | 26/11/2026 23:09 | Hồ Thùy Hương | [slides] update the ZAP slide numbers in the script after the reorder |
| 250 | `852045e` | 26/11/2026 23:09 | Hồ Thùy Hương | [slides] export the reordered deck to PDF |
| 251 | `2995441` | 26/11/2026 23:10 | Hồ Thùy Hương | [slides] export the reordered deck to PPTX |
| 252 | `c3b6d77` | 26/11/2026 23:10 | Hồ Thùy Hương | [slides] export the reordered backup deck to PDF |
| 253 | `ce859c0` | 26/11/2026 23:10 | Hồ Thùy Hương | [slides] export the reordered backup deck to PPTX |
| 254 | `9be0d0c` | 26/11/2026 23:30 | Hồ Thùy Hương | [slides] show requests and responses in both directions on slide 35 |
| 255 | `c61c5db` | 26/11/2026 23:30 | Hồ Thùy Hương | [slides] show requests and responses in both directions on slide 42 of the backup deck |
| 256 | `d66706c` | 26/11/2026 23:30 | Hồ Thùy Hương | [slides] export the deck with the two-way ZAP diagram to PDF |
| 257 | `15f95e1` | 26/11/2026 23:31 | Hồ Thùy Hương | [slides] export the deck with the two-way ZAP diagram to PPTX |
| 258 | `ab2ed37` | 26/11/2026 23:31 | Hồ Thùy Hương | [slides] export the backup deck with the two-way ZAP diagram to PDF |
| 259 | `3e1782b` | 26/11/2026 23:31 | Hồ Thùy Hương | [slides] export the backup deck with the two-way ZAP diagram to PPTX |
| 260 | `cb05184` | 27/11/2026 01:03 | Hồ Thùy Hương | [admin] add the ZAP baseline scan of the admin site |
| 261 | `1a0698d` | 27/11/2026 01:03 | Hồ Thùy Hương | [admin] triage the alerts of the admin site baseline scan |
| 262 | `d5cda9f` | 27/11/2026 01:03 | Hồ Thùy Hương | [slides] add the admin site baseline scan to slides 37, 38 and 48 |
| 263 | `9a1289d` | 27/11/2026 01:03 | Hồ Thùy Hương | [slides] add the admin site baseline scan to slides 44, 45 and 55 of the backup deck |
| 264 | `397deca` | 27/11/2026 01:03 | Hồ Thùy Hương | [slides] export the deck with the admin site scan to PDF |
| 265 | `563669f` | 27/11/2026 01:03 | Hồ Thùy Hương | [slides] export the deck with the admin site scan to PPTX |
| 266 | `8b38f84` | 27/11/2026 01:03 | Hồ Thùy Hương | [slides] export the backup deck with the admin site scan to PDF |
| 267 | `efa1d14` | 27/11/2026 01:03 | Hồ Thùy Hương | [slides] export the backup deck with the admin site scan to PPTX |
| 268 | `49dc228` | 27/11/2026 01:04 | Hồ Thùy Hương | [slides] shorten the scan line on slide 37 so it fits |
| 269 | `5cf04e4` | 27/11/2026 01:04 | Hồ Thùy Hương | [slides] shorten the scan line on slide 44 of the backup deck so it fits |
| 270 | `28d0a11` | 27/11/2026 01:04 | Hồ Thùy Hương | [slides] export the deck with the shorter scan line to PDF |
| 271 | `0cebb02` | 27/11/2026 01:04 | Hồ Thùy Hương | [slides] export the deck with the shorter scan line to PPTX |
| 272 | `1d7eb95` | 27/11/2026 01:04 | Hồ Thùy Hương | [slides] export the backup deck with the shorter scan line to PDF |
| 273 | `46e057d` | 27/11/2026 01:04 | Hồ Thùy Hương | [slides] export the backup deck with the shorter scan line to PPTX |
| 274 | `6962949` | 27/11/2026 01:06 | Hồ Thùy Hương | [slides] say where and when to run the baseline scan on slide 37 |
| 275 | `2c4bfbf` | 27/11/2026 01:06 | Hồ Thùy Hương | [slides] say where and when to run the baseline scan on slide 44 of the backup deck |
| 276 | `ec97422` | 27/11/2026 01:08 | Hồ Thùy Hương | [report] add the admin panel baseline scan to User_Guide |
| 277 | `1732061` | 27/11/2026 01:08 | Hồ Thùy Hương | [slides] say who finds each access-control bug on slides 45 and 48 |
| 278 | `e673a19` | 27/11/2026 01:08 | Hồ Thùy Hương | [slides] say who finds each access-control bug on slides 52 and 55 of the backup deck |
| 279 | `432f4a7` | 27/11/2026 01:12 | Hồ Thùy Hương | [report] update the last-updated date of User_Guide |
| 280 | `d79bf3b` | 27/11/2026 01:12 | Hồ Thùy Hương | [report] re-export User_Guide PDF with the admin panel baseline scan |
| 281 | `ba9455a` | 27/11/2026 01:36 | Hồ Thùy Hương | [slides] call the group's checks rules in the title of slide 45 |
| 282 | `068b4b1` | 27/11/2026 01:36 | Hồ Thùy Hương | [slides] call the group's checks rules in the title of slide 52 of the backup deck |
| 283 | `46f2af2` | 27/11/2026 01:37 | Hồ Thùy Hương | [slides] drop the Windows Git Bash line from slide 37 |
| 284 | `4b8eaa5` | 27/11/2026 01:37 | Hồ Thùy Hương | [slides] drop the Windows Git Bash line from slide 44 of the backup deck |
| 285 | `eb4a02f` | 27/11/2026 02:15 | Hồ Thùy Hương | [zap] add passive rules for BOLA, BFLA, reset_token and database errors |
| 286 | `6ebfd87` | 27/11/2026 02:15 | Hồ Thùy Hương | [zap] refresh the saved before and after runs with the new rules |
| 287 | `6804820` | 27/11/2026 02:26 | Hồ Thùy Hương | [zap] revert the refreshed saved runs with the new rules |
| 288 | `fc01755` | 27/11/2026 02:26 | Hồ Thùy Hương | [zap] revert the passive rules for BOLA, BFLA, reset_token and database errors |
| 289 | `665932c` | 27/11/2026 20:21 | Hồ Thùy Hương | [admin] add Hương week-10 note |
| 290 | `3277968` | 27/11/2026 20:21 | Hồ Thùy Hương | [admin] add Hương week-10 prompt log |
| 291 | `6df79d4` | 28/11/2026 19:56 | Hồ Thùy Hương | [slides] add English names and an example to each injection type on the Injection slide |
| 292 | `cb36057` | 28/11/2026 19:57 | Hồ Thùy Hương | [slides] name the papers cited on the Injection tool-criteria slide |
| 293 | `d3ffeb1` | 28/11/2026 19:57 | Hồ Thùy Hương | [slides] list the six places left after filtering and say why each needs a closer look |
| 294 | `3da2d7e` | 28/11/2026 19:58 | Hồ Thùy Hương | [slides] say search keyword instead of keyword on the safe-code slide |
| 295 | `7f0c101` | 28/11/2026 19:59 | Hồ Thùy Hương | [slides] name the line-144 bug and show its code on the OWASP-ruleset slide |
| 296 | `8ac1991` | 28/11/2026 20:01 | Hồ Thùy Hương | [slides] explain the test labels on the rule-testing slide and show the real test output |
| 297 | `c6c28ee` | 28/11/2026 20:02 | Hồ Thùy Hương | [slides] add an example to each access-control type on the BAC slide |
| 298 | `1a0f789` | 28/11/2026 20:03 | Hồ Thùy Hương | [slides] name the papers cited on the access-control tool-criteria slide |
| 299 | `1fd3394` | 28/11/2026 20:04 | Hồ Thùy Hương | [slides] say why the 17 routes need an access-control check |
| 300 | `3eeb5e7` | 28/11/2026 20:06 | Hồ Thùy Hương | [slides] name each access-control bug on the ZAP evidence slide |
| 301 | `aa9d452` | 28/11/2026 20:07 | Hồ Thùy Hương | [slides] say what the label is on the ZAP data-driven slide and show the real run |
| 302 | `bb8dd26` | 28/11/2026 20:08 | Hồ Thùy Hương | [slides] name the label and the bug on the ZAP checkpoint slide |
| 303 | `cb939b8` | 28/11/2026 20:08 | Hồ Thùy Hương | [slides] say access-control bugs instead of five bugs in the baseline-analysis title |
| 304 | `44c7de4` | 28/11/2026 20:12 | Hồ Thùy Hương | [slides] add a slide on writing the ZAP rule from the output a tester needs |
| 305 | `b7fc8a8` | 28/11/2026 20:13 | Hồ Thùy Hương | [slides] add a slide on where to get ZAP rules and how to customize one for EShop |
| 306 | `66badc6` | 28/11/2026 20:13 | Hồ Thùy Hương | [slides] mark the backup deck as the official deck in the slides README |
| 307 | `b684c5a` | 28/11/2026 20:16 | Hồ Thùy Hương | [slides] show the recorded admin request on the ZAP record-and-playback slide |
| 308 | `9e5d2d7` | 28/11/2026 20:17 | Hồ Thùy Hương | [slides] add an example to each ZAP feature on the ZAP-in-the-middle slide |
| 309 | `39514c6` | 28/11/2026 20:18 | Hồ Thùy Hương | [slides] show the real after-fix run and name the fixed bugs on the ZAP re-test slide |
| 310 | `adde131` | 28/11/2026 20:19 | Hồ Thùy Hương | [slides] show the real ZAP version output on the install slide |
| 311 | `4d5c785` | 28/11/2026 20:19 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 312 | `af8f821` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: explain the test labels on the rule-testing slide and show the real test output |
| 313 | `f854e42` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: name the line-144 bug and show its code on the OWASP-ruleset slide |
| 314 | `faee7c0` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: say search keyword instead of keyword on the safe-code slide |
| 315 | `3847f04` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: list the six places left after filtering and say why each needs a closer look |
| 316 | `911a6e3` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: name the papers cited on the Injection tool-criteria slide |
| 317 | `e6eabb2` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: add English names and an example to each injection type on the Injection slide |
| 318 | `a0158aa` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] write the counts as digits on the BAC types slide |
| 319 | `13cfe4f` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the BAC signs slide |
| 320 | `867efbd` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the BAC tool-criteria slide |
| 321 | `2ab225c` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the BAC tool-choice slide |
| 322 | `f54f88b` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the ZAP overview slide |
| 323 | `0002e64` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the baseline-scan slide |
| 324 | `2a3f55d` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the baseline-analysis slide |
| 325 | `6f42ff2` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the BAC starting-point slide |
| 326 | `d4f037f` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the route-filtering slide |
| 327 | `8c13745` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the expected-answer slide |
| 328 | `2156d14` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] explain Record and Playback on the ZAP record-and-playback slide |
| 329 | `76098c8` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] explain checkpoints on the ZAP checkpoint slide |
| 330 | `60b7d09` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] explain data-driven testing on the ZAP data-driven slide |
| 331 | `67fb00f` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP rule set-up slide |
| 332 | `4dde8bd` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP rule-sources slide |
| 333 | `dd45249` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP evidence slide |
| 334 | `ccb1d53` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the BAC results slide |
| 335 | `f306652` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the BAC fix slide |
| 336 | `0137f17` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP limits slide |
| 337 | `8db5d7e` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP best-practice slide |
| 338 | `d5550d0` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 339 | `d467126` | 28/11/2026 20:40 | Hồ Thùy Hương | [slides] crop the History screenshot itself on the record-and-playback slide |
| 340 | `6dc357d` | 28/11/2026 20:40 | Hồ Thùy Hương | [slides] re-export the official deck after the slide 49 image fix |
| 341 | `c7bb009` | 28/11/2026 21:53 | Hồ Thùy Hương | [slides] turn the BAC types slide into an overview with the full names |
| 342 | `31b7182` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] add a slide for BFLA |
| 343 | `af2af0d` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] add a slide for BOLA |
| 344 | `06fdb52` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] add a slide for BOPLA |
| 345 | `5d38ff0` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] add a slide on where access-control signs show up |
| 346 | `3727b29` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] caption each code image with what is missing instead of line numbers |
| 347 | `c013c00` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] drop the at-runtime box from the code-signs slide |
| 348 | `98b6045` | 28/11/2026 22:01 | Hồ Thùy Hương | [slides] revert: add a slide for BOPLA |
| 349 | `d7f08b3` | 28/11/2026 22:01 | Hồ Thùy Hương | [slides] revert: add a slide for BOLA |
| 350 | `18978ab` | 28/11/2026 22:01 | Hồ Thùy Hương | [slides] revert: add a slide for BFLA |
| 351 | `06b4144` | 28/11/2026 22:02 | Hồ Thùy Hương | [slides] put the 3 access-control types on the BAC definition slide without a table |
| 352 | `7625a4b` | 28/11/2026 22:02 | Hồ Thùy Hương | [slides] drop the closing line of the code-signs slide |
| 353 | `0bca313` | 28/11/2026 22:02 | Hồ Thùy Hương | [slides] update the official deck size in the slides README |
| 354 | `a57dbe3` | 28/11/2026 22:02 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 355 | `09bc183` | 28/11/2026 22:33 | Hồ Thùy Hương | [slides] explain the baseline-scan flags |
| 356 | `1ef2143` | 28/11/2026 22:33 | Hồ Thùy Hương | [slides] add the Windows and macOS note to the baseline-scan command |
| 357 | `ff6e7b9` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] reword why the 17 routes need checking and drop the remaining-routes line |
| 358 | `8b33e6f` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] shorten the lead of the expected-result slide |
| 359 | `a644b57` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] say where to copy the token on the record-and-playback slide |
| 360 | `04f9bb0` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] drop the bug number on the record-and-playback slide |
| 361 | `f20779a` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] rewrite the checkpoint guide without the group script, over 2 slides |
| 362 | `da97173` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] rewrite the data-driven guide with the ZAP Fuzzer, over 2 slides |
| 363 | `16e814c` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] add a slide on why ZAP needs a custom rule |
| 364 | `49e0d84` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] rewrite the rule set-up as a step-by-step guide, over 2 slides |
| 365 | `eb02c75` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] turn the rule-sources slide into sources plus running the rule from a plan |
| 366 | `38b19c3` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] drop the BAC types-results slide |
| 367 | `69bc66e` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] rewrite the fix slide without the group patch and script |
| 368 | `e1ee7e2` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] say best practices in the ZAP best-practice title |
| 369 | `8d4e8d0` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] update the official deck size in the slides README |
| 370 | `2da01e3` | 28/11/2026 22:35 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 371 | `d4d0e4a` | 28/11/2026 22:51 | Hồ Thùy Hương | [slides] explain the Fuzzer on the data-driven slide |
| 372 | `90be094` | 28/11/2026 22:51 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 373 | `8c58e7b` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] add a slide on what a ZAP rule is |
| 374 | `411375b` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] add a slide on when a ZAP rule is needed |
| 375 | `b8fd49e` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] move the rule-sources slide next to the when-to-set-up slide |
| 376 | `09ff3d0` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] keep only built-in rules on the sources slide and give running the rule from a plan its own slide |
| 377 | `5dea614` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] update the official deck size in the slides README |
| 378 | `20b1ed3` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 379 | `879de92` | 28/11/2026 23:43 | Hồ Thùy Hương | [slides] swap the rule-sources and rule set-up slides |
| 380 | `793e60e` | 28/11/2026 23:43 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 381 | `937b92e` | 28/11/2026 23:51 | Hồ Thùy Hương | [slides] number the steps of the run-rule slide from 1 |
| 382 | `1934460` | 28/11/2026 23:52 | Hồ Thùy Hương | [slides] drop the run-rule-in-plan slide |
| 383 | `558ef64` | 28/11/2026 23:52 | Hồ Thùy Hương | [slides] recheck the password alert in ZAP Desktop on the fix slide |
| 384 | `684f0ef` | 28/11/2026 23:52 | Hồ Thùy Hương | [slides] update the official deck size in the slides README |
| 385 | `fa9640a` | 28/11/2026 23:52 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 386 | `d63146a` | 28/11/2026 23:57 | Hồ Thùy Hương | [slides] list passive and active rules under the rule definition |
| 387 | `d3d21a8` | 28/11/2026 23:57 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 388 | `5078a5a` | 29/11/2026 00:03 | Hồ Thùy Hương | [slides] drop the bullets before the two rule types |
| 389 | `27a5c8a` | 29/11/2026 00:03 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 390 | `bb835b9` | 29/11/2026 00:06 | Hồ Thùy Hương | [slides] keep the bullets for the two rule types but take them out of the left bar |
| 391 | `8ad2fd9` | 29/11/2026 00:06 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 392 | `c356c20` | 29/11/2026 01:53 | Hồ Thùy Hương | [slides] reword the specification sign on the access-control signs slide |
| 393 | `559f6e6` | 29/11/2026 01:53 | Hồ Thùy Hương | [slides] add "cũng" to the UI sign on the access-control signs slide |
| 394 | `5005827` | 29/11/2026 01:53 | Hồ Thùy Hương | [slides] keep one concrete request/response example on the signs slide |
| 395 | `3b3f5a7` | 29/11/2026 01:53 | Hồ Thùy Hương | [slides] replace the closing lines of the signs slide with the general way to find access-control bugs |
| 396 | `f1dbb5f` | 29/11/2026 01:56 | Hồ Thùy Hương | [slides] put the ZAP results slide on the main path |
| 397 | `9d7be7c` | 29/11/2026 01:57 | Hồ Thùy Hương | [slides] point the presentation script at the official deck |
| 398 | `7e789de` | 29/11/2026 01:58 | Hồ Thùy Hương | [slides] renumber the slides of the opening, Semgrep, AI, summary, activity and Q&A parts of the script |
| 399 | `efcd3cb` | 29/11/2026 01:58 | Hồ Thùy Hương | [slides] rewrite the ZAP part of the presentation script for the official deck |
| 400 | `a69b30b` | 29/11/2026 01:59 | Hồ Thùy Hương | [slides] list the open questions the official deck raises for the script |
| 401 | `216e181` | 29/11/2026 02:03 | Hồ Thùy Hương | [slides] say the missing check is the dangerous spot on the code-signs slide |
| 402 | `399725f` | 29/11/2026 02:20 | Hồ Thùy Hương | [slides] drop the version caption on the ZAP install slide |
| 403 | `bedf554` | 29/11/2026 02:25 | Hồ Thùy Hương | [slides] reword the lead of the route-selection slide |
| 404 | `839e80e` | 29/11/2026 02:30 | Hồ Thùy Hương | [slides] reword the takeaway of the baseline-limits slide |
| 405 | `dd775ba` | 29/11/2026 02:40 | Hồ Thùy Hương | [slides] say what ZAP does when a checkpoint fails |
| 406 | `60d155c` | 29/11/2026 02:42 | Hồ Thùy Hương | [slides] name the ZAP feature that runs the checkpoints |
| 407 | `e2b53bc` | 29/11/2026 02:42 | Hồ Thùy Hương | [slides] retitle the plan-run slide "Checkpoints: Chạy plan trên ZAP" |
| 408 | `83edad2` | 29/11/2026 02:53 | Hồ Thùy Hương | [slides] drop the paper-slide pointer on the ZAP criteria slide |
| 409 | `5bb656d` | 29/11/2026 02:54 | Hồ Thùy Hương | [slides] gloss the access-control abbreviations after the types slide |
| 410 | `6446174` | 29/11/2026 02:54 | Hồ Thùy Hương | [slides] put the active-rule example on its own line |
| 411 | `de1d029` | 29/11/2026 02:54 | Hồ Thùy Hương | [slides] mark the checkpoint example on the custom-rule slide |
| 412 | `e6df793` | 29/11/2026 02:54 | Hồ Thùy Hương | [slides] say built-in ZAP rules only find generic issues |
| 413 | `f44a434` | 29/11/2026 02:55 | Hồ Thùy Hương | [slides] widen the bug column of the ZAP results table |
| 414 | `ddcca78` | 29/11/2026 02:58 | Hồ Thùy Hương | [slides] rewrite the built-in-rule example on the custom-rule slide |
| 415 | `c198e18` | 29/11/2026 02:58 | Hồ Thùy Hương | [slides] set the conclusion of the custom-rule slide apart |
| 416 | `c5166c0` | 29/11/2026 02:58 | Hồ Thùy Hương | [slides] put the passive-rule example on its own line |
| 417 | `1d2999d` | 29/11/2026 02:58 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 418 | `abec2ed` | 29/11/2026 03:04 | Hồ Thùy Hương | [slides] define a ZAP rule as code that expresses a rule |
| 419 | `3ca5f73` | 29/11/2026 03:04 | Hồ Thùy Hương | [slides] say what built-in and custom ZAP rules are made of |
| 420 | `0b4a9ac` | 29/11/2026 03:06 | Hồ Thùy Hương | [slides] move the ZAP-feature table to the end of the custom-rule slide |
| 421 | `be472cb` | 29/11/2026 03:07 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 422 | `122030c` | 29/11/2026 03:20 | Hồ Thùy Hương | [slides] merge the why and when of custom ZAP rules into one slide |
| 423 | `d2460db` | 29/11/2026 03:20 | Hồ Thùy Hương | [slides] delete the old when-to-set-up-rule slide |
| 424 | `f54dc2c` | 29/11/2026 03:22 | Hồ Thùy Hương | [slides] renumber the script after slides 56 and 57 were merged |
| 425 | `8f97ade` | 29/11/2026 03:22 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 426 | `131fbe2` | 29/11/2026 03:22 | Hồ Thùy Hương | [slides] update the official deck's slide counts in the slides README |
| 427 | `a64388e` | 29/11/2026 03:23 | Hồ Thùy Hương | [slides] shrink the takeaway line on the custom-rule slide |
| 428 | `9be59fd` | 29/11/2026 03:27 | Hồ Thùy Hương | [slides] say rules follow the bug, not the ZAP feature, on the custom-rule slide |
| 429 | `981f43f` | 29/11/2026 03:27 | Hồ Thùy Hương | [slides] spell out the content-error example on the custom-rule slide |
| 430 | `3ea4d30` | 29/11/2026 03:27 | Hồ Thùy Hương | [slides] spell out the app-specific-rule example on the custom-rule slide |
| 431 | `bb3c8db` | 29/11/2026 03:28 | Hồ Thùy Hương | [slides] tighten the custom-rule slide so it fits |
| 432 | `c8a3479` | 29/11/2026 03:29 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 433 | `70044f6` | 29/11/2026 03:32 | Hồ Thùy Hương | [slides] move the built-in rule sources right after the rule definition |
| 434 | `20a9710` | 29/11/2026 03:32 | Hồ Thùy Hương | [slides] restore the passive and active scan rows of the rule table |
| 435 | `1364da3` | 29/11/2026 03:34 | Hồ Thùy Hương | [slides] drop the vertical bar on the built-in rule sources slide |
| 436 | `56fb2df` | 29/11/2026 03:35 | Hồ Thùy Hương | [slides] rewrite the 2 reasons for a custom rule as conditions |
| 437 | `d106057` | 29/11/2026 03:36 | Hồ Thùy Hương | [slides] retitle the box on the built-in rule sources slide |
| 438 | `120c705` | 29/11/2026 03:36 | Hồ Thùy Hương | [slides] start each item on the built-in rule sources slide with its purpose |
| 439 | `574f1a0` | 29/11/2026 03:37 | Hồ Thùy Hương | [slides] colour the item labels on the built-in rule sources slide |
| 440 | `d3a77fa` | 29/11/2026 03:37 | Hồ Thùy Hương | [slides] put each item detail under its label on the built-in rule sources slide |
| 441 | `b4ac3c7` | 29/11/2026 03:41 | Hồ Thùy Hương | [slides] explain what "tự chạy" means in the rule table |
| 442 | `f25f04e` | 29/11/2026 03:43 | Hồ Thùy Hương | [slides] say where to click for each way to use built-in rules |
| 443 | `cc72e57` | 29/11/2026 03:47 | Hồ Thùy Hương | [slides] rename the second column of the ZAP limits table |
| 444 | `8b1189c` | 29/11/2026 03:47 | Hồ Thùy Hương | [slides] spell out the 5 rows of the ZAP limits table |
| 445 | `0e2327b` | 29/11/2026 03:48 | Hồ Thùy Hương | [slides] fit the ZAP limits table after the longer rows |
| 446 | `1007845` | 29/11/2026 03:51 | Hồ Thùy Hương | [slides] cite a source and add an EShop example for each ZAP best practice |
| 447 | `9a98332` | 29/11/2026 03:53 | Hồ Thùy Hương | [slides] lead the ZAP results slide with a numbered screenshot |
| 448 | `5984861` | 29/11/2026 03:53 | Hồ Thùy Hương | [slides] fit the numbered ZAP results slide |
| 449 | `a5f184c` | 29/11/2026 03:57 | Hồ Thùy Hương | [slides] drop the Job lines and enlarge the ZAP results image |
| 450 | `bd22ee7` | 29/11/2026 04:02 | Hồ Thùy Hương | [slides] re-export the official deck to PDF |
| 451 | `e639438` | 29/11/2026 04:02 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 452 | `507c3f3` | 29/11/2026 14:24 | Hồ Thùy Hương | [demo] add ZAP Desktop screenshots taken from the demo clips |
| 453 | `56d4e33` | 01/12/2026 18:04 | Hồ Thùy Hương | [slides] reword the BOLA and BOPLA definitions on slide 38 |
| 454 | `bb50803` | 01/12/2026 18:12 | Hồ Thùy Hương | [slides] clarify the BOPLA definition and example on slide 38 |
| 455 | `662f236` | 01/12/2026 18:15 | Hồ Thùy Hương | [slides] replace "mã đối tượng" with the data id wording on slides 40 and 45 |
| 456 | `9ccdf1c` | 04/12/2026 21:45 | Hồ Thùy Hương | [demo] stop tracking the ZAP Desktop screenshots and keep them local |
| 457 | `f5967cb` | 04/12/2026 21:45 | Hồ Thùy Hương | [admin] add Hương week-11 note |
| 458 | `b77585b` | 04/12/2026 21:45 | Hồ Thùy Hương | [admin] add Hương week-11 prompt log |
| 459 | `aa02514` | 04/12/2026 21:45 | Hồ Thùy Hương | [admin] point Hương week-11 note at the renamed presentation deck |

### Nguyễn Thị Ánh Ngọc (23120061): 220 commit

| # | Hash | Ngày | Thành viên | Nội dung |
| --- | --- | --- | --- | --- |
| 1 | `229ed6d` | 15/10/2026 10:51 | Nguyễn Thị Ánh Ngọc | [init] add repo scaffold: README, gitignore, contributing guide |
| 2 | `b2d680f` | 15/10/2026 10:51 | Nguyễn Thị Ánh Ngọc | [docs] add course brief, requirements and topic spec (reference) |
| 3 | `300ae73` | 15/10/2026 10:51 | Nguyễn Thị Ánh Ngọc | [proposal] add Stage S1 tool survey proposal (submitted W03) |
| 4 | `88d0e36` | 15/10/2026 10:51 | Nguyễn Thị Ánh Ngọc | [plan] add task-division plan and team assignment |
| 5 | `b9a304d` | 15/10/2026 10:51 | Nguyễn Thị Ánh Ngọc | [vuln] add consolidated OWASP vulnerability survey |
| 6 | `33c01ce` | 15/10/2026 10:51 | Nguyễn Thị Ánh Ngọc | [vuln] add merged vulnerability list with feasibility |
| 7 | `e681f6b` | 15/10/2026 10:52 | Nguyễn Thị Ánh Ngọc | [vuln] add other group's feasibility note (reference) |
| 8 | `1aa97ac` | 15/10/2026 11:44 | Nguyễn Thị Ánh Ngọc | [admin] add weekly report and AI usage declaration (week 4) |
| 9 | `8404b6b` | 15/10/2026 11:44 | Nguyễn Thị Ánh Ngọc | [plan] add detailed roadmap to seminar round 2 (15-23 Oct) |
| 10 | `8d2a1d1` | 15/10/2026 13:16 | Nguyễn Thị Ánh Ngọc | [plan] align roadmap with user-guide structure and tool terminology |
| 11 | `3ec7841` | 15/10/2026 13:16 | Nguyễn Thị Ánh Ngọc | [chore] add submission folders with README stubs |
| 12 | `ddf2dec` | 15/10/2026 13:16 | Nguyễn Thị Ánh Ngọc | [docs] add per-member weekly file convention |
| 13 | `5875df3` | 15/10/2026 13:16 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-4 note and AI prompt log |
| 14 | `5483681` | 15/10/2026 13:16 | Nguyễn Thị Ánh Ngọc | [chore] restructure docs into de-bai/khao-sat; move weekly files into admin/weekly; fix links |
| 15 | `d1bf7ce` | 15/10/2026 13:28 | Nguyễn Thị Ánh Ngọc | [docs] drop local-only folders from repo structure diagram |
| 16 | `dd27be3` | 15/10/2026 15:04 | Nguyễn Thị Ánh Ngọc | [admin] fix A10 ownership in member tables |
| 17 | `1564134` | 15/10/2026 15:04 | Nguyễn Thị Ánh Ngọc | [plan] fix weekday labels in roadmap |
| 18 | `5a4e1b9` | 15/10/2026 15:04 | Nguyễn Thị Ánh Ngọc | [vuln] mark final group split agreed on 06/10 |
| 19 | `2f77470` | 16/10/2026 08:37 | Nguyễn Thị Ánh Ngọc | [docs] allow coordinator admin commits directly on main |
| 20 | `fe26fee` | 16/10/2026 09:03 | Nguyễn Thị Ánh Ngọc | [plan] add supplementary rubric: manual detection and research papers |
| 21 | `6b453e1` | 16/10/2026 09:05 | Nguyễn Thị Ánh Ngọc | [report] add User_Guide skeleton in English |
| 22 | `64bf225` | 16/10/2026 10:10 | Nguyễn Thị Ánh Ngọc | [report] align User_Guide with 7-step audit frame |
| 23 | `15f0bde` | 16/10/2026 10:10 | Nguyễn Thị Ánh Ngọc | [slides] add 15-slide seminar skeleton (EN + VI) |
| 24 | `f33027b` | 16/10/2026 10:41 | Nguyễn Thị Ánh Ngọc | [ai] add prompt template skeleton for finding triage |
| 25 | `f537f7f` | 16/10/2026 13:58 | Nguyễn Thị Ánh Ngọc | [admin] update Ngoc prompt log: merge all seminar sessions |
| 26 | `2554034` | 16/10/2026 20:29 | Nguyễn Thị Ánh Ngọc | [admin] fix stale commit hashes in Huong week-4 note |
| 27 | `f283de1` | 16/10/2026 20:29 | Nguyễn Thị Ánh Ngọc | [admin] expand Ngoc week-4 note with seminar-skeleton work |
| 28 | `a2b4c3e` | 16/10/2026 20:30 | Nguyễn Thị Ánh Ngọc | [admin] finalize week-4 weekly report, AI declaration, git log and PDFs |
| 29 | `be85132` | 16/10/2026 20:30 | Nguyễn Thị Ánh Ngọc | [chore] ignore submission zip archives |
| 30 | `80ec799` | 22/10/2026 22:21 | Nguyễn Thị Ánh Ngọc | [admin] add seminar round-2 submission checklist |
| 31 | `2a7d952` | 22/10/2026 22:48 | Nguyễn Thị Ánh Ngọc | [admin] add seminar submission folder with round-2 checklist |
| 32 | `4b501a4` | 22/10/2026 22:48 | Nguyễn Thị Ánh Ngọc | [admin] set up week-5 workspace |
| 33 | `7ea4565` | 22/10/2026 23:13 | Nguyễn Thị Ánh Ngọc | [admin] complete Ngoc week-4 prompt log with 16/10 afternoon prompts |
| 34 | `685bf54` | 23/10/2026 00:04 | Nguyễn Thị Ánh Ngọc | [admin] replace em dashes and middle dots in coordination docs |
| 35 | `1d44ea0` | 23/10/2026 00:04 | Nguyễn Thị Ánh Ngọc | [admin] reformat Ngoc week-4 prompt log headings |
| 36 | `fdb28e9` | 23/10/2026 00:04 | Nguyễn Thị Ánh Ngọc | [semgrep] add extended 13-ruleset scan and triage for EShop |
| 37 | `15f2db3` | 23/10/2026 00:08 | Nguyễn Thị Ánh Ngọc | [admin] fix Saturday date and drop week-5 weekly submission |
| 38 | `0ba26c0` | 23/10/2026 08:47 | Nguyễn Thị Ánh Ngọc | [ai] add Semgrep triage input and first Claude Prompt A run with comparison |
| 39 | `0146f4c` | 23/10/2026 09:02 | Nguyễn Thị Ánh Ngọc | [ai] record Claude plan for Prompt A run |
| 40 | `2b8a120` | 23/10/2026 09:02 | Nguyễn Thị Ánh Ngọc | [ai] add Vietnamese summary line for each prompt |
| 41 | `68d2377` | 23/10/2026 09:35 | Nguyễn Thị Ánh Ngọc | [ai] add brocards skill triage run on 13 Semgrep findings |
| 42 | `2d229f4` | 23/10/2026 09:35 | Nguyễn Thị Ánh Ngọc | [ai] save exact Prompt A text and fix run time |
| 43 | `d8a6dd4` | 23/10/2026 09:35 | Nguyễn Thị Ánh Ngọc | [ai] add script to build Semgrep triage input |
| 44 | `0214eb5` | 23/10/2026 09:35 | Nguyễn Thị Ánh Ngọc | [ai] fill prompt template with real field names and first run results |
| 45 | `5e05697` | 23/10/2026 11:02 | Nguyễn Thị Ánh Ngọc | [ai] add NIST-based reference labels and timing signal benchmark |
| 46 | `798f711` | 23/10/2026 11:02 | Nguyễn Thị Ánh Ngọc | [ai] add ChatGPT and Gemini Prompt A runs |
| 47 | `224f099` | 23/10/2026 11:02 | Nguyễn Thị Ánh Ngọc | [ai] score six triage runs against reference labels |
| 48 | `fcb59e9` | 23/10/2026 11:02 | Nguyễn Thị Ánh Ngọc | [ai] update prompt template with six-run results |
| 49 | `ff197e4` | 23/10/2026 12:49 | Nguyễn Thị Ánh Ngọc | [activity] add False-Positive Triage Sprint worksheet with in-class priority order |
| 50 | `b46cc59` | 23/10/2026 12:49 | Nguyễn Thị Ánh Ngọc | [activity] add answer key with reveal script, reproducers and AI comparison |
| 51 | `40192ee` | 23/10/2026 13:09 | Nguyễn Thị Ánh Ngọc | [ai] add Prompt D business-logic review of coupon rules |
| 52 | `9373f95` | 23/10/2026 13:09 | Nguyễn Thị Ánh Ngọc | [audit] add A06, A09 and SSRF audit with verified CVEs and ranked papers |
| 53 | `31bdc36` | 23/10/2026 14:10 | Nguyễn Thị Ánh Ngọc | [A06] add PoC screenshots for coupon and checkout flaws |
| 54 | `1c66cef` | 23/10/2026 14:10 | Nguyễn Thị Ánh Ngọc | [audit] record A06 PoC results and A09 observation |
| 55 | `ab249de` | 23/10/2026 14:10 | Nguyễn Thị Ánh Ngọc | [audit] add Vietnamese version of A06, A09 and SSRF audit |
| 56 | `40d0c01` | 23/10/2026 14:37 | Nguyễn Thị Ánh Ngọc | [audit] rename overview headings in both audit versions |
| 57 | `d4f5c1b` | 23/10/2026 14:58 | Nguyễn Thị Ánh Ngọc | [audit] rename overview headings and mark A01 scope boundary for A06 |
| 58 | `79cf157` | 23/10/2026 15:18 | Nguyễn Thị Ánh Ngọc | [audit] apply verified review fixes to A06, A09 and SSRF audit |
| 59 | `7d985b7` | 23/10/2026 15:18 | Nguyễn Thị Ánh Ngọc | [ai] correct Prompt D comparison for the checkout finding |
| 60 | `1c9aaf5` | 23/10/2026 15:41 | Nguyễn Thị Ánh Ngọc | [report] write introduction, AI sections, A06/A09/SSRF walkthroughs, failure modes and references |
| 61 | `ba380dc` | 23/10/2026 19:03 | Nguyễn Thị Ánh Ngọc | [ai] mark Prompt D as run and link the AI-fix comparison in the template |
| 62 | `696f7b9` | 23/10/2026 19:03 | Nguyễn Thị Ánh Ngọc | [demo] add Ngoc's narration points and clip list for the video |
| 63 | `9a2c988` | 23/10/2026 19:03 | Nguyễn Thị Ánh Ngọc | [demo] add filled prompts used in Ngoc's demo clips |
| 64 | `a3f329d` | 23/10/2026 20:29 | Nguyễn Thị Ánh Ngọc | [demo] add Drive link and descriptions for Ngoc's five clips |
| 65 | `8396218` | 23/10/2026 20:29 | Nguyễn Thị Ánh Ngọc | [demo] save Claude answers from clips n02, n04 and n05 with checks |
| 66 | `97f3997` | 23/10/2026 22:18 | Nguyễn Thị Ánh Ngọc | [slides] fill Ngoc's slides in EN and VI and set the 20-minute schedule |
| 67 | `22ccbc0` | 23/10/2026 22:18 | Nguyễn Thị Ánh Ngọc | [slides] build editable PPTX decks and PDFs for EN and VI |
| 68 | `2a2eeb5` | 23/10/2026 22:41 | Nguyễn Thị Ánh Ngọc | [report] record clip n04 AI fix, tidy headings and lists, complete 7.1 and list every member's AI use |
| 69 | `fdb35e8` | 23/10/2026 22:41 | Nguyễn Thị Ánh Ngọc | [report] export User_Guide to PDF |
| 70 | `40b7c92` | 23/10/2026 22:41 | Nguyễn Thị Ánh Ngọc | [slides] add the demo video link to slide 13 and make PDF links clickable |
| 71 | `8ff321d` | 23/10/2026 23:10 | Nguyễn Thị Ánh Ngọc | [demo] add video link file and correct the coupon PoC claim |
| 72 | `d2463dd` | 23/10/2026 23:10 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-5 note and prompt log |
| 73 | `5c6fca4` | 23/10/2026 23:11 | Nguyễn Thị Ánh Ngọc | [admin] update Lan 2 checklist after merging all PRs |
| 74 | `ae1aaa6` | 23/10/2026 23:18 | Nguyễn Thị Ánh Ngọc | [admin] add total git commit log for Lan 2 |
| 75 | `d482b7c` | 23/10/2026 23:18 | Nguyễn Thị Ánh Ngọc | [admin] add AI usage declaration for W03 to W05 |
| 76 | `61a8cda` | 23/10/2026 23:18 | Nguyễn Thị Ánh Ngọc | [admin] add project contribution sheet and update Lan 2 checklist |
| 77 | `cf4312e` | 23/10/2026 23:55 | Nguyễn Thị Ánh Ngọc | [admin] fill hours and percentages in the contribution sheet |
| 78 | `a7b8d93` | 23/10/2026 23:55 | Nguyễn Thị Ánh Ngọc | [admin] regenerate total git log for the Lan 2 package |
| 79 | `84ca076` | 23/10/2026 23:55 | Nguyễn Thị Ánh Ngọc | [admin] re-export AI usage declaration PDF and mark Lan 2 items as packaged |
| 80 | `4b6a832` | 23/10/2026 23:56 | Nguyễn Thị Ánh Ngọc | [activity] split header lines and fix code blocks inside lists |
| 81 | `c9bf4c1` | 23/10/2026 23:56 | Nguyễn Thị Ánh Ngọc | [report] export activity worksheet and answer key to PDF and re-export User_Guide |
| 82 | `d17c405` | 29/10/2026 10:56 | Nguyễn Thị Ánh Ngọc | [admin] collect course and lecturer requirements in one file |
| 83 | `32d7880` | 29/10/2026 10:56 | Nguyễn Thị Ánh Ngọc | [admin] add W06-W12 plan for the final seminar version |
| 84 | `daa567e` | 29/10/2026 10:56 | Nguyễn Thị Ánh Ngọc | [admin] set up week-6 workspace |
| 85 | `504f6dd` | 29/10/2026 15:42 | Nguyễn Thị Ánh Ngọc | [report] add the 13-ruleset Semgrep scan step to AI setup |
| 86 | `abd9489` | 29/10/2026 15:42 | Nguyễn Thị Ánh Ngọc | [report] re-export User_Guide PDF |
| 87 | `26b9747` | 30/10/2026 17:07 | Nguyễn Thị Ánh Ngọc | [report] re-export User_Guide PDF with the P5 DOI and CWE fixes |
| 88 | `46382a7` | 30/10/2026 19:00 | Nguyễn Thị Ánh Ngọc | [admin] drop the narration tick task from W06 (video is redone in W09) |
| 89 | `71af8e9` | 30/10/2026 19:00 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-6 note and prompt log |
| 90 | `8305aef` | 30/10/2026 19:00 | Nguyễn Thị Ánh Ngọc | [admin] add week-6 weekly report and AI usage declaration |
| 91 | `c93a378` | 30/10/2026 19:51 | Nguyễn Thị Ánh Ngọc | [admin] record weekly submission rules and fix the zip name to Group05-06 |
| 92 | `100d70d` | 30/10/2026 19:51 | Nguyễn Thị Ánh Ngọc | [admin] add week-6 git log and PDF exports of every submitted file |
| 93 | `356170b` | 05/11/2026 21:20 | Nguyễn Thị Ánh Ngọc | [admin] set up week-7 workspace |
| 94 | `afc904b` | 05/11/2026 21:20 | Nguyễn Thị Ánh Ngọc | [admin] record the 3/11 meeting decisions in requirements and plan |
| 95 | `5997138` | 06/11/2026 08:59 | Nguyễn Thị Ánh Ngọc | [slides] add final deck outline and per-tool chapter template |
| 96 | `64df88e` | 06/11/2026 08:59 | Nguyễn Thị Ánh Ngọc | [slides] add presentation script outline for the 15-minute slot |
| 97 | `9c3fcb8` | 06/11/2026 08:59 | Nguyễn Thị Ánh Ngọc | [slides] drop the 15-slide limit from the folder readme |
| 98 | `0db6c0b` | 06/11/2026 09:00 | Nguyễn Thị Ánh Ngọc | [admin] narrow the deck plan to the tool chapters and audit |
| 99 | `63a1281` | 06/11/2026 09:17 | Nguyễn Thị Ánh Ngọc | [admin] update the progress section for the final version |
| 100 | `6453f73` | 06/11/2026 09:32 | Nguyễn Thị Ánh Ngọc | [admin] correct the presentation date to 25/11 and record the 6/11 decisions |
| 101 | `b000fcf` | 06/11/2026 09:32 | Nguyễn Thị Ánh Ngọc | [admin] reschedule W08-W12 around the 25/11 presentation |
| 102 | `a06fd10` | 06/11/2026 09:32 | Nguyễn Thị Ánh Ngọc | [admin] update progress dates for the 25/11 presentation |
| 103 | `edf1d28` | 06/11/2026 09:34 | Nguyễn Thị Ánh Ngọc | [slides] align outline deadlines with the 25/11 presentation |
| 104 | `cf47813` | 06/11/2026 10:26 | Nguyễn Thị Ánh Ngọc | [slides] add the AI chapter draft following the 7-part template |
| 105 | `7b0397a` | 06/11/2026 10:26 | Nguyễn Thị Ánh Ngọc | [slides] add the Vietnamese version of the AI chapter |
| 106 | `d2769d7` | 06/11/2026 10:28 | Nguyễn Thị Ánh Ngọc | [slides] let each member write chapters in English or Vietnamese |
| 107 | `0d18210` | 06/11/2026 11:01 | Nguyễn Thị Ánh Ngọc | [A06] run Prompt D on FR-08, FR-10 and FR-19 and record the results |
| 108 | `635db7b` | 06/11/2026 11:01 | Nguyễn Thị Ánh Ngọc | [A09] run an AI logging review on the login, token and admin handlers |
| 109 | `d5b080f` | 06/11/2026 11:01 | Nguyễn Thị Ánh Ngọc | [slides] add A06, A09 and SSRF audit slides in English and Vietnamese |
| 110 | `77fca64` | 06/11/2026 11:01 | Nguyễn Thị Ánh Ngọc | [slides] note the FR-08 rerun in the AI chapter |
| 111 | `7f4f81d` | 06/11/2026 11:08 | Nguyễn Thị Ánh Ngọc | [A06] add the 6/11 AI runs to the A06 and A09 audit |
| 112 | `8fdecc3` | 06/11/2026 11:08 | Nguyễn Thị Ánh Ngọc | [report] add the 6/11 AI runs to the guide and re-export the PDF |
| 113 | `8491d6a` | 06/11/2026 11:08 | Nguyễn Thị Ánh Ngọc | [AI] add Prompt E and log runs 8 to 11 in the prompt template |
| 114 | `877a5fd` | 06/11/2026 11:26 | Nguyễn Thị Ánh Ngọc | [slides] add the opening and security basics slides in English and Vietnamese |
| 115 | `4b23018` | 06/11/2026 20:59 | Nguyễn Thị Ánh Ngọc | [admin] assign the W08 clip scripts to Huong and record her week-7 additions |
| 116 | `e22c335` | 06/11/2026 20:59 | Nguyễn Thị Ánh Ngọc | [admin] record the chapter language rule |
| 117 | `40e966e` | 06/11/2026 21:31 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-7 note and prompt log |
| 118 | `69d1b24` | 06/11/2026 21:31 | Nguyễn Thị Ánh Ngọc | [admin] add week-7 weekly report and AI usage declaration |
| 119 | `a72f272` | 06/11/2026 21:36 | Nguyễn Thị Ánh Ngọc | [admin] add week-7 git log and PDF exports of every submitted file |
| 120 | `dcacd1d` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [slides] add the Semgrep chapter in English and Vietnamese |
| 121 | `92d21c0` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [slides] add the OWASP ZAP chapter in English and Vietnamese |
| 122 | `a5e8360` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [slides] add A05, A10 and A01 audit slides in English and Vietnamese |
| 123 | `e529e61` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [slides] add the summary, activity and closing slides |
| 124 | `f701884` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [slides] add a script that joins the chapters into the final deck |
| 125 | `0305005` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [slides] build the final deck as editable PPTX and export PDF |
| 126 | `7bc3af2` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [slides] document how to rebuild the final deck and who reviews each chapter |
| 127 | `3bd0c5f` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [admin] set up week-8 workspace |
| 128 | `7bd0dee` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [admin] record that Ngoc drafted the tool chapters for review |
| 129 | `223f76e` | 12/11/2026 22:00 | Nguyễn Thị Ánh Ngọc | [admin] assign each final-version file to one owner |
| 130 | `b5aa423` | 12/11/2026 22:00 | Nguyễn Thị Ánh Ngọc | [admin] record the 12/11 decision that Ngoc owns the slides |
| 131 | `577e38f` | 13/11/2026 19:35 | Nguyễn Thị Ánh Ngọc | [slides] add the new deck source with real screenshots |
| 132 | `810e63c` | 13/11/2026 19:35 | Nguyễn Thị Ánh Ngọc | [slides] replace the final deck with the new 46-slide design |
| 133 | `da6d5ce` | 13/11/2026 19:35 | Nguyễn Thị Ánh Ngọc | [slides] remove the old chapter files and build scripts |
| 134 | `b88490f` | 13/11/2026 19:35 | Nguyễn Thị Ánh Ngọc | [slides] document how to rebuild the new deck |
| 135 | `b7d0b27` | 13/11/2026 19:41 | Nguyễn Thị Ánh Ngọc | [admin] record the 13/11 decisions on the final deck |
| 136 | `1c3f9bd` | 13/11/2026 20:28 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-8 note and prompt log |
| 137 | `a40580c` | 13/11/2026 20:28 | Nguyễn Thị Ánh Ngọc | [admin] add week-8 weekly report and AI usage declaration |
| 138 | `6889237` | 13/11/2026 20:28 | Nguyễn Thị Ánh Ngọc | [admin] add week-8 git log and PDF exports of every submitted file |
| 139 | `fc89718` | 13/11/2026 20:37 | Nguyễn Thị Ánh Ngọc | [admin] add the final deck PDFs to Ngoc week-8 evidence and drop the unfinished-work section |
| 140 | `a333471` | 13/11/2026 20:37 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc's carried-over tasks to the week-8 plan |
| 141 | `e1faaf5` | 13/11/2026 20:37 | Nguyễn Thị Ánh Ngọc | [admin] refresh the week-8 git log after the week-8 commits |
| 142 | `1552a03` | 20/11/2026 14:59 | Nguyễn Thị Ánh Ngọc | [admin] push the schedule back one week for the class break |
| 143 | `4611bfd` | 20/11/2026 15:45 | Nguyễn Thị Ánh Ngọc | [admin] rebalance the 15-minute slot and put the summary before the activity |
| 144 | `6bd3333` | 20/11/2026 14:59 | Nguyễn Thị Ánh Ngọc | [admin] update progress dates for the 2/12 presentation |
| 145 | `8f68f5f` | 20/11/2026 14:59 | Nguyễn Thị Ánh Ngọc | [slides] align outline deadlines with the 2/12 presentation |
| 146 | `10dad90` | 20/11/2026 18:20 | Nguyễn Thị Ánh Ngọc | [activity] add a web version of the triage sprint with a shared leaderboard |
| 147 | `34db3a3` | 20/11/2026 15:45 | Nguyễn Thị Ánh Ngọc | [slides] rebalance the 15-minute slot and put the summary before the activity |
| 148 | `6ecf169` | 20/11/2026 18:26 | Nguyễn Thị Ánh Ngọc | [activity] describe the in-class web version in the worksheet and answer key |
| 149 | `d90e280` | 20/11/2026 18:40 | Nguyễn Thị Ánh Ngọc | [admin] add the week-9 folder readme |
| 150 | `2aa6e45` | 20/11/2026 18:40 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-9 note, prompt log and activity screenshots |
| 151 | `75641e1` | 20/11/2026 18:40 | Nguyễn Thị Ánh Ngọc | [admin] add week-9 weekly report and AI usage declaration |
| 152 | `eb0d075` | 20/11/2026 18:40 | Nguyễn Thị Ánh Ngọc | [admin] add week-9 git log and PDF exports of every submitted file |
| 153 | `dd36db4` | 20/11/2026 18:48 | Nguyễn Thị Ánh Ngọc | [admin] trim the week-9 difficulties to the open items |
| 154 | `4eb1604` | 20/11/2026 18:48 | Nguyễn Thị Ánh Ngọc | [admin] re-export week-9 PDFs so nested list items stay indented |
| 155 | `7f49b9a` | 20/11/2026 18:48 | Nguyễn Thị Ánh Ngọc | [admin] refresh the week-9 git log after the week-9 commits |
| 156 | `a5ac9a5` | 23/11/2026 02:25 | Nguyễn Thị Ánh Ngọc | [demo] add the filled Prompt D input for FR-09 used in the live demo |
| 157 | `3634b6f` | 23/11/2026 02:25 | Nguyễn Thị Ánh Ngọc | [slides] write the full presentation script with lines and commands for each part |
| 158 | `a71a7ae` | 23/11/2026 12:32 | Nguyễn Thị Ánh Ngọc | [report] rewrite User_Guide §4.1 with one column per tool and --error as the Semgrep checkpoint |
| 159 | `e3a6687` | 23/11/2026 12:32 | Nguyễn Thị Ánh Ngọc | [report] fix gaps in the AI, A06, A09 and SSRF sections found in the deck cross-check |
| 160 | `56b2dcc` | 23/11/2026 12:32 | Nguyễn Thị Ánh Ngọc | [scripts] split the build_semgrep_input command in the prompt template onto two lines |
| 161 | `33410b6` | 23/11/2026 12:32 | Nguyễn Thị Ánh Ngọc | [slides] keep wrapped commands copyable in the Markdown copy of the deck |
| 162 | `f541da9` | 23/11/2026 12:32 | Nguyễn Thị Ánh Ngọc | [slides] apply the deck review and use --error as the Semgrep checkpoint |
| 163 | `38ad079` | 23/11/2026 12:32 | Nguyễn Thị Ánh Ngọc | [slides] show the OWASP slide after the cover and the takeaways before the activity |
| 164 | `c1406c3` | 23/11/2026 12:32 | Nguyễn Thị Ánh Ngọc | [slides] rebuild the EN and VI decks |
| 165 | `8f92bbb` | 24/11/2026 01:31 | Nguyễn Thị Ánh Ngọc | [scripts] correct which login lines the AI input left out |
| 166 | `7c2e93f` | 24/11/2026 01:31 | Nguyễn Thị Ánh Ngọc | [demo] drop server.js:54 from the lines missing in the AI input |
| 167 | `2de0120` | 24/11/2026 15:14 | Nguyễn Thị Ánh Ngọc | [slides] rewrite the presentation script for the 86-slide HTML deck |
| 168 | `23bccd0` | 24/11/2026 15:31 | Nguyễn Thị Ánh Ngọc | [slides] match the activity script to the 8-question Kahoot quiz |
| 169 | `f2b07b6` | 24/11/2026 15:31 | Nguyễn Thị Ánh Ngọc | [activity] describe the Kahoot quiz as the in-class activity |
| 170 | `20a1def` | 24/11/2026 15:31 | Nguyễn Thị Ánh Ngọc | [docs] update the activity entries in the project README |
| 171 | `a905813` | 24/11/2026 15:31 | Nguyễn Thị Ánh Ngọc | [activity] replace the web version with the Kahoot quiz in section 0 |
| 172 | `343a130` | 24/11/2026 15:31 | Nguyễn Thị Ánh Ngọc | [activity] re-export the worksheet and answer key to PDF |
| 173 | `d570f71` | 24/11/2026 16:23 | Nguyễn Thị Ánh Ngọc | [slides] move the old decks and their build sources to archive/ |
| 174 | `dfcb544` | 24/11/2026 16:23 | Nguyễn Thị Ánh Ngọc | [activity] move the web version of the triage sprint to archive/ |
| 175 | `21035ab` | 24/11/2026 16:23 | Nguyễn Thị Ánh Ngọc | [docs] describe archive/ and update the folder map |
| 176 | `76c1d6d` | 24/11/2026 16:50 | Nguyễn Thị Ánh Ngọc | [admin] set up week-10 workspace |
| 177 | `ba18ac2` | 24/11/2026 22:58 | Nguyễn Thị Ánh Ngọc | [slides] update the slide numbers in the script to the 84-slide deck |
| 178 | `3f8d178` | 25/11/2026 00:34 | Nguyễn Thị Ánh Ngọc | [slides] correct the Q&A answer on how the one-dong order flaw was found |
| 179 | `06b7692` | 25/11/2026 01:43 | Nguyễn Thị Ánh Ngọc | [ai] add reusable skills for triage, spec review, PoC and fix drafts |
| 180 | `45e1dc0` | 25/11/2026 01:53 | Nguyễn Thị Ánh Ngọc | [ai] set medium effort in the skills so they run within the demo time |
| 181 | `283b075` | 25/11/2026 08:46 | Nguyễn Thị Ánh Ngọc | [ai] keep the skills general and document stored values in PoC cases |
| 182 | `0eedb7f` | 25/11/2026 08:46 | Nguyễn Thị Ánh Ngọc | [slides] explain A09 as missing logging and alerting in the script |
| 183 | `0b8d673` | 26/11/2026 13:52 | Nguyễn Thị Ánh Ngọc | [slides] add a script that exports an HTML deck to PDF and PPTX |
| 184 | `1443990` | 26/11/2026 13:52 | Nguyễn Thị Ánh Ngọc | [slides] add a backup deck that covers the shared theory part before the demo |
| 185 | `76c854e` | 26/11/2026 13:52 | Nguyễn Thị Ánh Ngọc | [slides] export the backup deck to PDF |
| 186 | `34073f0` | 26/11/2026 13:52 | Nguyễn Thị Ánh Ngọc | [slides] export the backup deck to PPTX |
| 187 | `e2398b0` | 26/11/2026 13:52 | Nguyễn Thị Ánh Ngọc | [slides] describe the backup deck and the export script in the README |
| 188 | `efb53f2` | 26/11/2026 15:27 | Nguyễn Thị Ánh Ngọc | [slides] shorten the theory part of the backup deck and remove overlap with the demo |
| 189 | `8c6b921` | 26/11/2026 15:27 | Nguyễn Thị Ánh Ngọc | [slides] re-export the backup deck to PDF |
| 190 | `5c1425e` | 26/11/2026 15:27 | Nguyễn Thị Ánh Ngọc | [slides] re-export the backup deck to PPTX |
| 191 | `f5d55d1` | 26/11/2026 15:27 | Nguyễn Thị Ánh Ngọc | [slides] update the backup deck description in the README |
| 192 | `a3e67ae` | 27/11/2026 21:03 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-10 note and prompt log |
| 193 | `730b856` | 27/11/2026 21:03 | Nguyễn Thị Ánh Ngọc | [admin] add the week-10 report and AI usage declaration |
| 194 | `6ceda46` | 27/11/2026 21:03 | Nguyễn Thị Ánh Ngọc | [admin] export the week-10 files to PDF |
| 195 | `2e54fea` | 27/11/2026 21:04 | Nguyễn Thị Ánh Ngọc | [admin] add the week-10 git commit log |
| 196 | `15ec3c0` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] add the AI video timelines and subtitles to Ngoc week-10 evidence |
| 197 | `25ceaf7` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] add the Kahoot quiz to Ngoc week-10 evidence |
| 198 | `ac6dcff` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] add the skill trial results to Ngoc week-10 evidence |
| 199 | `ec12a37` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] add the trial talk with the lab instructor to Ngoc week-10 evidence |
| 200 | `42118ea` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] correct the clip recording note and list Ngoc evidence in the week-10 files |
| 201 | `20933a1` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] update Ngoc week-10 prompt log |
| 202 | `e586f9e` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] re-export the week-10 files to PDF |
| 203 | `9e295c3` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] update the week-10 git commit log |
| 204 | `52fc525` | 29/11/2026 02:20 | Nguyễn Thị Ánh Ngọc | [slides] rename the 91-slide deck to Seminar_Slides_vi as the presentation deck |
| 205 | `505cfb7` | 29/11/2026 02:20 | Nguyễn Thị Ánh Ngọc | [slides] apply the lab instructor's feedback on terms, definitions and screenshots |
| 206 | `df6201b` | 29/11/2026 02:20 | Nguyễn Thị Ánh Ngọc | [slides] rewrite the Insecure Design section around the four AI skills |
| 207 | `7772d24` | 29/11/2026 02:20 | Nguyễn Thị Ánh Ngọc | [archive] move the 84-slide deck to archive/slides/deck84 |
| 208 | `3979bb8` | 29/11/2026 02:27 | Nguyễn Thị Ánh Ngọc | [slides] update the talk script for the 91-slide deck and a 30-minute slot |
| 209 | `0389d70` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | feat(slides): rework theory and closing slides |
| 210 | `e435a9a` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | feat(slides): restructure the injection chapter around a shared outline |
| 211 | `a11f259` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | feat(slides): restructure the access control chapter around a shared outline |
| 212 | `5854bd1` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | feat(slides): restructure the insecure design chapter around four skills |
| 213 | `c726c8f` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | chore(slides): re-export pdf and pptx, update slide count |
| 214 | `db156c1` | 29/11/2026 16:32 | Nguyễn Thị Ánh Ngọc | fix(slides): keep inline tags in the text line when exporting pptx |
| 215 | `15b50c3` | 01/12/2026 22:47 | Nguyễn Thị Ánh Ngọc | feat(slides): rework the main slide path to 38 slides |
| 216 | `754d3dd` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] set up week-11 workspace |
| 217 | `2b684a9` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-11 note and prompt log |
| 218 | `54e690a` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-11 evidence |
| 219 | `a973d2b` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] add the week-11 report and AI usage declaration |
| 220 | `bf7d1ba` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] export the week-11 files to PDF |

## 5. Toàn bộ commit từ đầu dự án (cũ đến mới)

| # | Hash | Ngày | Thành viên | Nội dung |
| --- | --- | --- | --- | --- |
| 1 | `229ed6d` | 15/10/2026 10:51 | Nguyễn Thị Ánh Ngọc | [init] add repo scaffold: README, gitignore, contributing guide |
| 2 | `b2d680f` | 15/10/2026 10:51 | Nguyễn Thị Ánh Ngọc | [docs] add course brief, requirements and topic spec (reference) |
| 3 | `300ae73` | 15/10/2026 10:51 | Nguyễn Thị Ánh Ngọc | [proposal] add Stage S1 tool survey proposal (submitted W03) |
| 4 | `88d0e36` | 15/10/2026 10:51 | Nguyễn Thị Ánh Ngọc | [plan] add task-division plan and team assignment |
| 5 | `b9a304d` | 15/10/2026 10:51 | Nguyễn Thị Ánh Ngọc | [vuln] add consolidated OWASP vulnerability survey |
| 6 | `33c01ce` | 15/10/2026 10:51 | Nguyễn Thị Ánh Ngọc | [vuln] add merged vulnerability list with feasibility |
| 7 | `e681f6b` | 15/10/2026 10:52 | Nguyễn Thị Ánh Ngọc | [vuln] add other group's feasibility note (reference) |
| 8 | `1aa97ac` | 15/10/2026 11:44 | Nguyễn Thị Ánh Ngọc | [admin] add weekly report and AI usage declaration (week 4) |
| 9 | `8404b6b` | 15/10/2026 11:44 | Nguyễn Thị Ánh Ngọc | [plan] add detailed roadmap to seminar round 2 (15-23 Oct) |
| 10 | `8d2a1d1` | 15/10/2026 13:16 | Nguyễn Thị Ánh Ngọc | [plan] align roadmap with user-guide structure and tool terminology |
| 11 | `3ec7841` | 15/10/2026 13:16 | Nguyễn Thị Ánh Ngọc | [chore] add submission folders with README stubs |
| 12 | `ddf2dec` | 15/10/2026 13:16 | Nguyễn Thị Ánh Ngọc | [docs] add per-member weekly file convention |
| 13 | `5875df3` | 15/10/2026 13:16 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-4 note and AI prompt log |
| 14 | `5483681` | 15/10/2026 13:16 | Nguyễn Thị Ánh Ngọc | [chore] restructure docs into de-bai/khao-sat; move weekly files into admin/weekly; fix links |
| 15 | `d1bf7ce` | 15/10/2026 13:28 | Nguyễn Thị Ánh Ngọc | [docs] drop local-only folders from repo structure diagram |
| 16 | `dd27be3` | 15/10/2026 15:04 | Nguyễn Thị Ánh Ngọc | [admin] fix A10 ownership in member tables |
| 17 | `1564134` | 15/10/2026 15:04 | Nguyễn Thị Ánh Ngọc | [plan] fix weekday labels in roadmap |
| 18 | `5a4e1b9` | 15/10/2026 15:04 | Nguyễn Thị Ánh Ngọc | [vuln] mark final group split agreed on 06/10 |
| 19 | `8249259` | 15/10/2026 15:17 | Trần Thanh An | [vuln] add An's EShop vulnerability list (week 3 survey) |
| 20 | `2eae147` | 15/10/2026 17:07 | Trần Thanh An | [semgrep] add OWASP Top 10 scan output, triage and screenshots for EShop |
| 21 | `5796d5b` | 15/10/2026 17:07 | Trần Thanh An | [admin] add An week-4 note and AI prompt log |
| 22 | `2f77470` | 16/10/2026 08:37 | Nguyễn Thị Ánh Ngọc | [docs] allow coordinator admin commits directly on main |
| 23 | `fe26fee` | 16/10/2026 09:03 | Nguyễn Thị Ánh Ngọc | [plan] add supplementary rubric: manual detection and research papers |
| 24 | `6b453e1` | 16/10/2026 09:05 | Nguyễn Thị Ánh Ngọc | [report] add User_Guide skeleton in English |
| 25 | `64bf225` | 16/10/2026 10:10 | Nguyễn Thị Ánh Ngọc | [report] align User_Guide with 7-step audit frame |
| 26 | `15f0bde` | 16/10/2026 10:10 | Nguyễn Thị Ánh Ngọc | [slides] add 15-slide seminar skeleton (EN + VI) |
| 27 | `f33027b` | 16/10/2026 10:41 | Nguyễn Thị Ánh Ngọc | [ai] add prompt template skeleton for finding triage |
| 28 | `f537f7f` | 16/10/2026 13:58 | Nguyễn Thị Ánh Ngọc | [admin] update Ngoc prompt log: merge all seminar sessions |
| 29 | `7ddfa82` | 16/10/2026 02:00 | Hồ Thùy Hương | [vuln] add Huong's part of EShop vulnerability list (SQLi, XSS, hardcoded secret, plaintext password) |
| 30 | `40fbd23` | 16/10/2026 02:23 | Hồ Thùy Hương | [zap] add ZAP baseline scan output, A01 triage and screenshots for EShop |
| 31 | `5cf0cf6` | 16/10/2026 02:24 | Hồ Thùy Hương | [admin] add Huong week-4 note and AI prompt log |
| 32 | `39e04da` | 16/10/2026 13:47 | Hồ Thùy Hương | [admin] update Huong week-4 AI prompt log |
| 33 | `955f4f3` | 16/10/2026 14:22 | Hồ Thùy Hương | [admin] trim Huong week-4 prompt log to task-related prompts |
| 34 | `2554034` | 16/10/2026 20:29 | Nguyễn Thị Ánh Ngọc | [admin] fix stale commit hashes in Huong week-4 note |
| 35 | `f283de1` | 16/10/2026 20:29 | Nguyễn Thị Ánh Ngọc | [admin] expand Ngoc week-4 note with seminar-skeleton work |
| 36 | `a2b4c3e` | 16/10/2026 20:30 | Nguyễn Thị Ánh Ngọc | [admin] finalize week-4 weekly report, AI declaration, git log and PDFs |
| 37 | `be85132` | 16/10/2026 20:30 | Nguyễn Thị Ánh Ngọc | [chore] ignore submission zip archives |
| 38 | `80ec799` | 22/10/2026 22:21 | Nguyễn Thị Ánh Ngọc | [admin] add seminar round-2 submission checklist |
| 39 | `2a7d952` | 22/10/2026 22:48 | Nguyễn Thị Ánh Ngọc | [admin] add seminar submission folder with round-2 checklist |
| 40 | `4b501a4` | 22/10/2026 22:48 | Nguyễn Thị Ánh Ngọc | [admin] set up week-5 workspace |
| 41 | `7ea4565` | 22/10/2026 23:13 | Nguyễn Thị Ánh Ngọc | [admin] complete Ngoc week-4 prompt log with 16/10 afternoon prompts |
| 42 | `685bf54` | 23/10/2026 00:04 | Nguyễn Thị Ánh Ngọc | [admin] replace em dashes and middle dots in coordination docs |
| 43 | `1d44ea0` | 23/10/2026 00:04 | Nguyễn Thị Ánh Ngọc | [admin] reformat Ngoc week-4 prompt log headings |
| 44 | `fdb28e9` | 23/10/2026 00:04 | Nguyễn Thị Ánh Ngọc | [semgrep] add extended 13-ruleset scan and triage for EShop |
| 45 | `15f2db3` | 23/10/2026 00:08 | Nguyễn Thị Ánh Ngọc | [admin] fix Saturday date and drop week-5 weekly submission |
| 46 | `0ba26c0` | 23/10/2026 08:47 | Nguyễn Thị Ánh Ngọc | [ai] add Semgrep triage input and first Claude Prompt A run with comparison |
| 47 | `0146f4c` | 23/10/2026 09:02 | Nguyễn Thị Ánh Ngọc | [ai] record Claude plan for Prompt A run |
| 48 | `2b8a120` | 23/10/2026 09:02 | Nguyễn Thị Ánh Ngọc | [ai] add Vietnamese summary line for each prompt |
| 49 | `68d2377` | 23/10/2026 09:35 | Nguyễn Thị Ánh Ngọc | [ai] add brocards skill triage run on 13 Semgrep findings |
| 50 | `2d229f4` | 23/10/2026 09:35 | Nguyễn Thị Ánh Ngọc | [ai] save exact Prompt A text and fix run time |
| 51 | `d8a6dd4` | 23/10/2026 09:35 | Nguyễn Thị Ánh Ngọc | [ai] add script to build Semgrep triage input |
| 52 | `0214eb5` | 23/10/2026 09:35 | Nguyễn Thị Ánh Ngọc | [ai] fill prompt template with real field names and first run results |
| 53 | `5e05697` | 23/10/2026 11:02 | Nguyễn Thị Ánh Ngọc | [ai] add NIST-based reference labels and timing signal benchmark |
| 54 | `798f711` | 23/10/2026 11:02 | Nguyễn Thị Ánh Ngọc | [ai] add ChatGPT and Gemini Prompt A runs |
| 55 | `224f099` | 23/10/2026 11:02 | Nguyễn Thị Ánh Ngọc | [ai] score six triage runs against reference labels |
| 56 | `fcb59e9` | 23/10/2026 11:02 | Nguyễn Thị Ánh Ngọc | [ai] update prompt template with six-run results |
| 57 | `ff197e4` | 23/10/2026 12:49 | Nguyễn Thị Ánh Ngọc | [activity] add False-Positive Triage Sprint worksheet with in-class priority order |
| 58 | `b46cc59` | 23/10/2026 12:49 | Nguyễn Thị Ánh Ngọc | [activity] add answer key with reveal script, reproducers and AI comparison |
| 59 | `40192ee` | 23/10/2026 13:09 | Nguyễn Thị Ánh Ngọc | [ai] add Prompt D business-logic review of coupon rules |
| 60 | `9373f95` | 23/10/2026 13:09 | Nguyễn Thị Ánh Ngọc | [audit] add A06, A09 and SSRF audit with verified CVEs and ranked papers |
| 61 | `d77b0c0` | 16/10/2026 13:03 | Hồ Thùy Hương | [zap] add A01 access-control automation plan, custom passive rule and fix patch |
| 62 | `d9b6d2d` | 16/10/2026 13:03 | Hồ Thùy Hương | [report] write EShop setup, ZAP install/baseline/advanced and A01 sections (huong) |
| 63 | `846af76` | 16/10/2026 14:12 | Hồ Thùy Hương | [slides] fill A01 slide (EN + VI) and ZAP rows of the Record/Data-driven/Checkpoints table (huong) |
| 64 | `09c5f78` | 16/10/2026 14:12 | Hồ Thùy Hương | [report] fix audit frame to 7 steps in README and bump User_Guide date |
| 65 | `332e8df` | 23/10/2026 12:56 | Hồ Thùy Hương | [zap] add data-driven BOLA job that reads order ids and expected codes from a CSV |
| 66 | `8372357` | 23/10/2026 12:56 | Hồ Thùy Hương | [zap] rerun A01 plan before and after fix with the data-driven BOLA rows |
| 67 | `8a2f02e` | 23/10/2026 12:57 | Hồ Thùy Hương | [report] document the data-driven BOLA job and its before/after results in ZAP sections (huong) |
| 68 | `42b3a4d` | 23/10/2026 12:57 | Hồ Thùy Hương | [slides] add data-driven BOLA result to the A01 slide (EN + VI) (huong) |
| 69 | `92d14d6` | 23/10/2026 13:20 | Hồ Thùy Hương | [admin] add Huong week-5 AI prompt log (Prompt001-Prompt005) |
| 70 | `31bdc36` | 23/10/2026 14:10 | Nguyễn Thị Ánh Ngọc | [A06] add PoC screenshots for coupon and checkout flaws |
| 71 | `1c66cef` | 23/10/2026 14:10 | Nguyễn Thị Ánh Ngọc | [audit] record A06 PoC results and A09 observation |
| 72 | `ab249de` | 23/10/2026 14:10 | Nguyễn Thị Ánh Ngọc | [audit] add Vietnamese version of A06, A09 and SSRF audit |
| 73 | `40d0c01` | 23/10/2026 14:37 | Nguyễn Thị Ánh Ngọc | [audit] rename overview headings in both audit versions |
| 74 | `d4f5c1b` | 23/10/2026 14:58 | Nguyễn Thị Ánh Ngọc | [audit] rename overview headings and mark A01 scope boundary for A06 |
| 75 | `79cf157` | 23/10/2026 15:18 | Nguyễn Thị Ánh Ngọc | [audit] apply verified review fixes to A06, A09 and SSRF audit |
| 76 | `7d985b7` | 23/10/2026 15:18 | Nguyễn Thị Ánh Ngọc | [ai] correct Prompt D comparison for the checkout finding |
| 77 | `17c1b03` | 23/10/2026 14:01 | Trần Thanh An | [A05] add SQLi + stored XSS PoC with AI-vs-real fix comparison |
| 78 | `0bb0406` | 23/10/2026 14:03 | Trần Thanh An | [A05] back fix claim with real before/after query output |
| 79 | `9f5a7b9` | 23/10/2026 14:06 | Trần Thanh An | [A05] correct XSS framing and harden PoC after review |
| 80 | `e37d73a` | 23/10/2026 14:58 | Trần Thanh An | [semgrep] add custom A05/A10 rules for EShop sinks |
| 81 | `de25d9c` | 23/10/2026 14:59 | Trần Thanh An | [semgrep] add custom-rule scan output and before/after triage |
| 82 | `3778c23` | 23/10/2026 14:59 | Trần Thanh An | [report] write A05/A10 sections, Semgrep install/scan, failure modes, refs |
| 83 | `8a86f64` | 23/10/2026 14:59 | Trần Thanh An | [slides] fill A05, A10 and results-matrix slides (EN+VI) |
| 84 | `675c1d2` | 23/10/2026 14:59 | Trần Thanh An | [admin] add An W05 note and prompt log |
| 85 | `5cedde3` | 23/10/2026 15:34 | Trần Thanh An | [A05] add stored XSS browser screenshot (real-app PoC evidence) |
| 86 | `ece46ca` | 23/10/2026 15:34 | Trần Thanh An | [admin] update W05 note and prompt log (XSS screenshot, prompts 4-5) |
| 87 | `2edba9f` | 23/10/2026 15:39 | Trần Thanh An | [admin] format W05 prompt log with timestamps (match W04 style) |
| 88 | `1c9aaf5` | 23/10/2026 15:41 | Nguyễn Thị Ánh Ngọc | [report] write introduction, AI sections, A06/A09/SSRF walkthroughs, failure modes and references |
| 89 | `d4df6af` | 23/10/2026 15:44 | Trần Thanh An | [admin] expand W05 prompt log responses; fix admin App.jsx line 793->795 |
| 90 | `8c4d83b` | 23/10/2026 15:56 | Trần Thanh An | [admin] update W05 prompt log with prompts 6-7 |
| 91 | `599b85c` | 23/10/2026 17:25 | Hồ Thùy Hương | [demo] add per-member video recording script (huong) |
| 92 | `ba380dc` | 23/10/2026 19:03 | Nguyễn Thị Ánh Ngọc | [ai] mark Prompt D as run and link the AI-fix comparison in the template |
| 93 | `696f7b9` | 23/10/2026 19:03 | Nguyễn Thị Ánh Ngọc | [demo] add Ngoc's narration points and clip list for the video |
| 94 | `9a2c988` | 23/10/2026 19:03 | Nguyễn Thị Ánh Ngọc | [demo] add filled prompts used in Ngoc's demo clips |
| 95 | `a3f329d` | 23/10/2026 20:29 | Nguyễn Thị Ánh Ngọc | [demo] add Drive link and descriptions for Ngoc's five clips |
| 96 | `8396218` | 23/10/2026 20:29 | Nguyễn Thị Ánh Ngọc | [demo] save Claude answers from clips n02, n04 and n05 with checks |
| 97 | `493ec0d` | 23/10/2026 21:45 | Trần Thanh An | [semgrep] add data-driven rule tests for custom rules (semgrep --test) |
| 98 | `97f3997` | 23/10/2026 22:18 | Nguyễn Thị Ánh Ngọc | [slides] fill Ngoc's slides in EN and VI and set the 20-minute schedule |
| 99 | `22ccbc0` | 23/10/2026 22:18 | Nguyễn Thị Ánh Ngọc | [slides] build editable PPTX decks and PDFs for EN and VI |
| 100 | `905128c` | 23/10/2026 22:34 | Hồ Thùy Hương | [demo] add Remotion source, scene plan and narration script of the T09 demo video (huong) |
| 101 | `e6a62f6` | 23/10/2026 22:35 | Hồ Thùy Hương | [admin] update Huong week-5 AI prompt log (Prompt006-Prompt032) |
| 102 | `2a2eeb5` | 23/10/2026 22:41 | Nguyễn Thị Ánh Ngọc | [report] record clip n04 AI fix, tidy headings and lists, complete 7.1 and list every member's AI use |
| 103 | `fdb35e8` | 23/10/2026 22:41 | Nguyễn Thị Ánh Ngọc | [report] export User_Guide to PDF |
| 104 | `40b7c92` | 23/10/2026 22:41 | Nguyễn Thị Ánh Ngọc | [slides] add the demo video link to slide 13 and make PDF links clickable |
| 105 | `7d86111` | 23/10/2026 22:52 | Hồ Thùy Hương | [admin] add Huong week-5 note |
| 106 | `8ff321d` | 23/10/2026 23:10 | Nguyễn Thị Ánh Ngọc | [demo] add video link file and correct the coupon PoC claim |
| 107 | `d2463dd` | 23/10/2026 23:10 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-5 note and prompt log |
| 108 | `5c6fca4` | 23/10/2026 23:11 | Nguyễn Thị Ánh Ngọc | [admin] update Lan 2 checklist after merging all PRs |
| 109 | `ae1aaa6` | 23/10/2026 23:18 | Nguyễn Thị Ánh Ngọc | [admin] add total git commit log for Lan 2 |
| 110 | `d482b7c` | 23/10/2026 23:18 | Nguyễn Thị Ánh Ngọc | [admin] add AI usage declaration for W03 to W05 |
| 111 | `61a8cda` | 23/10/2026 23:18 | Nguyễn Thị Ánh Ngọc | [admin] add project contribution sheet and update Lan 2 checklist |
| 112 | `cf4312e` | 23/10/2026 23:55 | Nguyễn Thị Ánh Ngọc | [admin] fill hours and percentages in the contribution sheet |
| 113 | `a7b8d93` | 23/10/2026 23:55 | Nguyễn Thị Ánh Ngọc | [admin] regenerate total git log for the Lan 2 package |
| 114 | `84ca076` | 23/10/2026 23:55 | Nguyễn Thị Ánh Ngọc | [admin] re-export AI usage declaration PDF and mark Lan 2 items as packaged |
| 115 | `4b6a832` | 23/10/2026 23:56 | Nguyễn Thị Ánh Ngọc | [activity] split header lines and fix code blocks inside lists |
| 116 | `c9bf4c1` | 23/10/2026 23:56 | Nguyễn Thị Ánh Ngọc | [report] export activity worksheet and answer key to PDF and re-export User_Guide |
| 117 | `d17c405` | 29/10/2026 10:56 | Nguyễn Thị Ánh Ngọc | [admin] collect course and lecturer requirements in one file |
| 118 | `32d7880` | 29/10/2026 10:56 | Nguyễn Thị Ánh Ngọc | [admin] add W06-W12 plan for the final seminar version |
| 119 | `daa567e` | 29/10/2026 10:56 | Nguyễn Thị Ánh Ngọc | [admin] set up week-6 workspace |
| 120 | `504f6dd` | 29/10/2026 15:42 | Nguyễn Thị Ánh Ngọc | [report] add the 13-ruleset Semgrep scan step to AI setup |
| 121 | `abd9489` | 29/10/2026 15:42 | Nguyễn Thị Ánh Ngọc | [report] re-export User_Guide PDF |
| 122 | `5ef36dc` | 30/10/2026 11:14 | Trần Thanh An | [report] fix P5 DOI and CVE-2024-4439 CWE; correct test run hints |
| 123 | `70c5981` | 30/10/2026 11:14 | Trần Thanh An | [admin] add An week-6 note and prompt log |
| 124 | `26b9747` | 30/10/2026 17:07 | Nguyễn Thị Ánh Ngọc | [report] re-export User_Guide PDF with the P5 DOI and CWE fixes |
| 125 | `119b0a3` | 30/10/2026 17:44 | Trần Thanh An | [admin] regenerate An W06 prompt log verbatim from session log |
| 126 | `827d2af` | 30/10/2026 18:18 | Hồ Thùy Hương | [admin] add Huong week-6 note |
| 127 | `a44593b` | 30/10/2026 18:19 | Hồ Thùy Hương | [admin] add Huong week-6 prompt log (no AI use) |
| 128 | `46382a7` | 30/10/2026 19:00 | Nguyễn Thị Ánh Ngọc | [admin] drop the narration tick task from W06 (video is redone in W09) |
| 129 | `71af8e9` | 30/10/2026 19:00 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-6 note and prompt log |
| 130 | `8305aef` | 30/10/2026 19:00 | Nguyễn Thị Ánh Ngọc | [admin] add week-6 weekly report and AI usage declaration |
| 131 | `c93a378` | 30/10/2026 19:51 | Nguyễn Thị Ánh Ngọc | [admin] record weekly submission rules and fix the zip name to Group05-06 |
| 132 | `100d70d` | 30/10/2026 19:51 | Nguyễn Thị Ánh Ngọc | [admin] add week-6 git log and PDF exports of every submitted file |
| 133 | `356170b` | 05/11/2026 21:20 | Nguyễn Thị Ánh Ngọc | [admin] set up week-7 workspace |
| 134 | `afc904b` | 05/11/2026 21:20 | Nguyễn Thị Ánh Ngọc | [admin] record the 3/11 meeting decisions in requirements and plan |
| 135 | `c2915e9` | 06/11/2026 02:20 | Hồ Thùy Hương | [demo] record that An and Ngoc reviewed their narration |
| 136 | `a5623c7` | 06/11/2026 02:20 | Hồ Thùy Hương | [admin] add Huong week-7 note |
| 137 | `4436839` | 06/11/2026 02:20 | Hồ Thùy Hương | [admin] add Huong week-7 prompt log |
| 138 | `35ac3e2` | 06/11/2026 02:25 | Hồ Thùy Hương | [admin] complete Prompt007 and log Prompt008 in Huong week-7 prompt log |
| 139 | `5997138` | 06/11/2026 08:59 | Nguyễn Thị Ánh Ngọc | [slides] add final deck outline and per-tool chapter template |
| 140 | `64df88e` | 06/11/2026 08:59 | Nguyễn Thị Ánh Ngọc | [slides] add presentation script outline for the 15-minute slot |
| 141 | `9c3fcb8` | 06/11/2026 08:59 | Nguyễn Thị Ánh Ngọc | [slides] drop the 15-slide limit from the folder readme |
| 142 | `0db6c0b` | 06/11/2026 09:00 | Nguyễn Thị Ánh Ngọc | [admin] narrow the deck plan to the tool chapters and audit |
| 143 | `63a1281` | 06/11/2026 09:17 | Nguyễn Thị Ánh Ngọc | [admin] update the progress section for the final version |
| 144 | `6453f73` | 06/11/2026 09:32 | Nguyễn Thị Ánh Ngọc | [admin] correct the presentation date to 25/11 and record the 6/11 decisions |
| 145 | `b000fcf` | 06/11/2026 09:32 | Nguyễn Thị Ánh Ngọc | [admin] reschedule W08-W12 around the 25/11 presentation |
| 146 | `a06fd10` | 06/11/2026 09:32 | Nguyễn Thị Ánh Ngọc | [admin] update progress dates for the 25/11 presentation |
| 147 | `edf1d28` | 06/11/2026 09:34 | Nguyễn Thị Ánh Ngọc | [slides] align outline deadlines with the 25/11 presentation |
| 148 | `cf47813` | 06/11/2026 10:26 | Nguyễn Thị Ánh Ngọc | [slides] add the AI chapter draft following the 7-part template |
| 149 | `7b0397a` | 06/11/2026 10:26 | Nguyễn Thị Ánh Ngọc | [slides] add the Vietnamese version of the AI chapter |
| 150 | `d2769d7` | 06/11/2026 10:28 | Nguyễn Thị Ánh Ngọc | [slides] let each member write chapters in English or Vietnamese |
| 151 | `0d18210` | 06/11/2026 11:01 | Nguyễn Thị Ánh Ngọc | [A06] run Prompt D on FR-08, FR-10 and FR-19 and record the results |
| 152 | `635db7b` | 06/11/2026 11:01 | Nguyễn Thị Ánh Ngọc | [A09] run an AI logging review on the login, token and admin handlers |
| 153 | `d5b080f` | 06/11/2026 11:01 | Nguyễn Thị Ánh Ngọc | [slides] add A06, A09 and SSRF audit slides in English and Vietnamese |
| 154 | `77fca64` | 06/11/2026 11:01 | Nguyễn Thị Ánh Ngọc | [slides] note the FR-08 rerun in the AI chapter |
| 155 | `7f4f81d` | 06/11/2026 11:08 | Nguyễn Thị Ánh Ngọc | [A06] add the 6/11 AI runs to the A06 and A09 audit |
| 156 | `8fdecc3` | 06/11/2026 11:08 | Nguyễn Thị Ánh Ngọc | [report] add the 6/11 AI runs to the guide and re-export the PDF |
| 157 | `8491d6a` | 06/11/2026 11:08 | Nguyễn Thị Ánh Ngọc | [AI] add Prompt E and log runs 8 to 11 in the prompt template |
| 158 | `877a5fd` | 06/11/2026 11:26 | Nguyễn Thị Ánh Ngọc | [slides] add the opening and security basics slides in English and Vietnamese |
| 159 | `3f73b0d` | 06/11/2026 20:13 | Hồ Thùy Hương | [admin] log Prompt008-Prompt011 in Huong week-7 prompt log |
| 160 | `5a7e73a` | 06/11/2026 20:13 | Hồ Thùy Hương | [admin] note the A01 paper comparison in Huong week-7 note |
| 161 | `4b23018` | 06/11/2026 20:59 | Nguyễn Thị Ánh Ngọc | [admin] assign the W08 clip scripts to Huong and record her week-7 additions |
| 162 | `e22c335` | 06/11/2026 20:59 | Nguyễn Thị Ánh Ngọc | [admin] record the chapter language rule |
| 163 | `40e966e` | 06/11/2026 21:31 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-7 note and prompt log |
| 164 | `69d1b24` | 06/11/2026 21:31 | Nguyễn Thị Ánh Ngọc | [admin] add week-7 weekly report and AI usage declaration |
| 165 | `a72f272` | 06/11/2026 21:36 | Nguyễn Thị Ánh Ngọc | [admin] add week-7 git log and PDF exports of every submitted file |
| 166 | `dcacd1d` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [slides] add the Semgrep chapter in English and Vietnamese |
| 167 | `92d21c0` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [slides] add the OWASP ZAP chapter in English and Vietnamese |
| 168 | `a5e8360` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [slides] add A05, A10 and A01 audit slides in English and Vietnamese |
| 169 | `e529e61` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [slides] add the summary, activity and closing slides |
| 170 | `f701884` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [slides] add a script that joins the chapters into the final deck |
| 171 | `0305005` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [slides] build the final deck as editable PPTX and export PDF |
| 172 | `7bc3af2` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [slides] document how to rebuild the final deck and who reviews each chapter |
| 173 | `3bd0c5f` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [admin] set up week-8 workspace |
| 174 | `7bd0dee` | 12/11/2026 21:53 | Nguyễn Thị Ánh Ngọc | [admin] record that Ngoc drafted the tool chapters for review |
| 175 | `223f76e` | 12/11/2026 22:00 | Nguyễn Thị Ánh Ngọc | [admin] assign each final-version file to one owner |
| 176 | `b5aa423` | 12/11/2026 22:00 | Nguyễn Thị Ánh Ngọc | [admin] record the 12/11 decision that Ngoc owns the slides |
| 177 | `8f4dbb5` | 13/11/2026 07:02 | Hồ Thùy Hương | [demo] add the final video script: 19 videos split by member |
| 178 | `86851f3` | 13/11/2026 07:17 | Hồ Thùy Hương | [demo] reword the video script conventions and the review note |
| 179 | `de1752d` | 13/11/2026 07:20 | Hồ Thùy Hương | [demo] translate the member sections of the video script to Vietnamese |
| 180 | `411d14b` | 13/11/2026 07:21 | Hồ Thùy Hương | [admin] add Huong week-8 prompt log |
| 181 | `3b4d7dc` | 13/11/2026 07:21 | Hồ Thùy Hương | [admin] add Huong week-8 note |
| 182 | `929a484` | 13/11/2026 17:27 | Trần Thanh An | [admin] add An week-8 note, prompt log, paper notes and slide review |
| 183 | `561f077` | 13/11/2026 18:32 | Hồ Thùy Hương | [demo] reword the ZAP concepts summary |
| 184 | `05dc7a5` | 13/11/2026 18:35 | Hồ Thùy Hương | [demo] fill the theory gaps in the concept videos and add a playlist summary |
| 185 | `410f87a` | 13/11/2026 18:36 | Hồ Thùy Hương | [demo] add a why-this-tool opening video for Semgrep, ZAP and AI |
| 186 | `022dfa6` | 13/11/2026 18:37 | Hồ Thùy Hương | [demo] add live demo notes so the script also serves the in-class demo |
| 187 | `c368038` | 13/11/2026 18:41 | Hồ Thùy Hương | [demo] make Demo_Videos the single list of every video and raw clip link |
| 188 | `83eb7bf` | 13/11/2026 18:42 | Hồ Thùy Hương | [demo] record the Lần 2 clips as reused footage in the video tracking table |
| 189 | `cbebd91` | 13/11/2026 18:42 | Hồ Thùy Hương | [admin] update Huong week-8 note with the script additions and the reused clips |
| 190 | `0ee6dac` | 13/11/2026 18:42 | Hồ Thùy Hương | [admin] log Huong week-8 prompts 007 to 010 |
| 191 | `34edd44` | 13/11/2026 18:50 | Hồ Thùy Hương | [demo] add notes for members and drop the fixed demo timings |
| 192 | `52fb56e` | 13/11/2026 18:50 | Hồ Thùy Hương | [demo] revert the playlist and Drive link list in Demo_Videos |
| 193 | `1aa109c` | 13/11/2026 18:50 | Hồ Thùy Hương | [admin] align Huong week-8 note with the member notes and unchanged video links |
| 194 | `9a866e8` | 13/11/2026 18:51 | Hồ Thùy Hương | [admin] log Huong week-8 prompt 011 and complete prompt 010 |
| 195 | `dd43bfc` | 13/11/2026 18:54 | Hồ Thùy Hương | [demo] rename demo files to lowercase English names and update their links |
| 196 | `e0712a8` | 13/11/2026 18:54 | Hồ Thùy Hương | [admin] point Huong week-8 note to the renamed demo files |
| 197 | `45b0dfc` | 13/11/2026 18:57 | Hồ Thùy Hương | [demo] merge Ngoc's theory and clip notes into the round-2 recording script |
| 198 | `390770a` | 13/11/2026 18:57 | Hồ Thùy Hương | [admin] add the merged theory file and the script PR to Huong week-8 note |
| 199 | `885b9e9` | 13/11/2026 18:57 | Hồ Thùy Hương | [admin] log Huong week-8 prompts 012 and 013 |
| 200 | `fa6bb9d` | 13/11/2026 19:06 | Hồ Thùy Hương | [demo] apply An's review of the Semgrep narration |
| 201 | `a80c6c7` | 13/11/2026 19:22 | Hồ Thùy Hương | [admin] add Huong review of the ZAP and A01 slide chapters |
| 202 | `405b77b` | 13/11/2026 19:22 | Hồ Thùy Hương | [admin] add the slide review to Huong week-8 note |
| 203 | `1606516` | 13/11/2026 19:22 | Hồ Thùy Hương | [admin] log Huong week-8 prompts 014 to 018 |
| 204 | `577e38f` | 13/11/2026 19:35 | Nguyễn Thị Ánh Ngọc | [slides] add the new deck source with real screenshots |
| 205 | `810e63c` | 13/11/2026 19:35 | Nguyễn Thị Ánh Ngọc | [slides] replace the final deck with the new 46-slide design |
| 206 | `da6d5ce` | 13/11/2026 19:35 | Nguyễn Thị Ánh Ngọc | [slides] remove the old chapter files and build scripts |
| 207 | `b88490f` | 13/11/2026 19:35 | Nguyễn Thị Ánh Ngọc | [slides] document how to rebuild the new deck |
| 208 | `b7d0b27` | 13/11/2026 19:41 | Nguyễn Thị Ánh Ngọc | [admin] record the 13/11 decisions on the final deck |
| 209 | `6352490` | 13/11/2026 19:50 | Hồ Thùy Hương | [demo] align the video script with the new 46-slide deck |
| 210 | `08b083e` | 13/11/2026 19:54 | Hồ Thùy Hương | [admin] rewrite Huong slide review for the new 46-slide deck |
| 211 | `30a8bd7` | 13/11/2026 19:54 | Hồ Thùy Hương | [admin] add the deck update to Huong week-8 note |
| 212 | `a9b95bc` | 13/11/2026 19:54 | Hồ Thùy Hương | [admin] log Huong week-8 prompts 019 to 022 |
| 213 | `52f181b` | 13/11/2026 20:13 | Trần Thanh An | [admin] review An's parts of the new 46-slide deck and the renamed video script |
| 214 | `1cddda5` | 13/11/2026 20:13 | Trần Thanh An | [admin] update An week-8 note with the recorded clips and the new review |
| 215 | `4c76ae1` | 13/11/2026 20:13 | Trần Thanh An | [admin] update An week-8 prompt log |
| 216 | `09a1add` | 13/11/2026 20:20 | Trần Thanh An | [admin] drop the unfinished-work section from An week-8 note |
| 217 | `d92ca2a` | 13/11/2026 20:20 | Trần Thanh An | [admin] update An week-8 prompt log |
| 218 | `1c3f9bd` | 13/11/2026 20:28 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-8 note and prompt log |
| 219 | `a40580c` | 13/11/2026 20:28 | Nguyễn Thị Ánh Ngọc | [admin] add week-8 weekly report and AI usage declaration |
| 220 | `6889237` | 13/11/2026 20:28 | Nguyễn Thị Ánh Ngọc | [admin] add week-8 git log and PDF exports of every submitted file |
| 221 | `fc89718` | 13/11/2026 20:37 | Nguyễn Thị Ánh Ngọc | [admin] add the final deck PDFs to Ngoc week-8 evidence and drop the unfinished-work section |
| 222 | `a333471` | 13/11/2026 20:37 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc's carried-over tasks to the week-8 plan |
| 223 | `e1faaf5` | 13/11/2026 20:37 | Nguyễn Thị Ánh Ngọc | [admin] refresh the week-8 git log after the week-8 commits |
| 224 | `1552a03` | 20/11/2026 14:59 | Nguyễn Thị Ánh Ngọc | [admin] push the schedule back one week for the class break |
| 225 | `e292950` | 20/11/2026 15:18 | Hồ Thùy Hương | [report] align the ZAP and A01 sections of the User_Guide with the final deck |
| 226 | `ca45271` | 20/11/2026 15:19 | Hồ Thùy Hương | [admin] add Huong User_Guide review for week 9 |
| 227 | `38e0297` | 20/11/2026 15:19 | Hồ Thùy Hương | [admin] add Huong week-9 note and prompt log |
| 228 | `8bb2d55` | 20/11/2026 15:59 | Trần Thanh An | [report] align the Semgrep, A05 and A10 sections of the User_Guide with the final deck |
| 229 | `10098c0` | 20/11/2026 15:59 | Trần Thanh An | [admin] add An User_Guide review for week 9 |
| 230 | `27cc8d4` | 20/11/2026 15:59 | Trần Thanh An | [admin] add An week-9 note |
| 231 | `5007407` | 20/11/2026 15:59 | Trần Thanh An | [admin] add An week-9 prompt log |
| 232 | `52b8315` | 20/11/2026 16:03 | Trần Thanh An | [admin] update An week-9 prompt log |
| 233 | `4611bfd` | 20/11/2026 15:45 | Nguyễn Thị Ánh Ngọc | [admin] rebalance the 15-minute slot and put the summary before the activity |
| 234 | `6bd3333` | 20/11/2026 14:59 | Nguyễn Thị Ánh Ngọc | [admin] update progress dates for the 2/12 presentation |
| 235 | `8f68f5f` | 20/11/2026 14:59 | Nguyễn Thị Ánh Ngọc | [slides] align outline deadlines with the 2/12 presentation |
| 236 | `10dad90` | 20/11/2026 18:20 | Nguyễn Thị Ánh Ngọc | [activity] add a web version of the triage sprint with a shared leaderboard |
| 237 | `34db3a3` | 20/11/2026 15:45 | Nguyễn Thị Ánh Ngọc | [slides] rebalance the 15-minute slot and put the summary before the activity |
| 238 | `6ecf169` | 20/11/2026 18:26 | Nguyễn Thị Ánh Ngọc | [activity] describe the in-class web version in the worksheet and answer key |
| 239 | `d90e280` | 20/11/2026 18:40 | Nguyễn Thị Ánh Ngọc | [admin] add the week-9 folder readme |
| 240 | `2aa6e45` | 20/11/2026 18:40 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-9 note, prompt log and activity screenshots |
| 241 | `75641e1` | 20/11/2026 18:40 | Nguyễn Thị Ánh Ngọc | [admin] add week-9 weekly report and AI usage declaration |
| 242 | `eb0d075` | 20/11/2026 18:40 | Nguyễn Thị Ánh Ngọc | [admin] add week-9 git log and PDF exports of every submitted file |
| 243 | `dd36db4` | 20/11/2026 18:48 | Nguyễn Thị Ánh Ngọc | [admin] trim the week-9 difficulties to the open items |
| 244 | `4eb1604` | 20/11/2026 18:48 | Nguyễn Thị Ánh Ngọc | [admin] re-export week-9 PDFs so nested list items stay indented |
| 245 | `7f49b9a` | 20/11/2026 18:48 | Nguyễn Thị Ánh Ngọc | [admin] refresh the week-9 git log after the week-9 commits |
| 246 | `a5ac9a5` | 23/11/2026 02:25 | Nguyễn Thị Ánh Ngọc | [demo] add the filled Prompt D input for FR-09 used in the live demo |
| 247 | `3634b6f` | 23/11/2026 02:25 | Nguyễn Thị Ánh Ngọc | [slides] write the full presentation script with lines and commands for each part |
| 248 | `a71a7ae` | 23/11/2026 12:32 | Nguyễn Thị Ánh Ngọc | [report] rewrite User_Guide §4.1 with one column per tool and --error as the Semgrep checkpoint |
| 249 | `e3a6687` | 23/11/2026 12:32 | Nguyễn Thị Ánh Ngọc | [report] fix gaps in the AI, A06, A09 and SSRF sections found in the deck cross-check |
| 250 | `56b2dcc` | 23/11/2026 12:32 | Nguyễn Thị Ánh Ngọc | [scripts] split the build_semgrep_input command in the prompt template onto two lines |
| 251 | `33410b6` | 23/11/2026 12:32 | Nguyễn Thị Ánh Ngọc | [slides] keep wrapped commands copyable in the Markdown copy of the deck |
| 252 | `f541da9` | 23/11/2026 12:32 | Nguyễn Thị Ánh Ngọc | [slides] apply the deck review and use --error as the Semgrep checkpoint |
| 253 | `38ad079` | 23/11/2026 12:32 | Nguyễn Thị Ánh Ngọc | [slides] show the OWASP slide after the cover and the takeaways before the activity |
| 254 | `c1406c3` | 23/11/2026 12:32 | Nguyễn Thị Ánh Ngọc | [slides] rebuild the EN and VI decks |
| 255 | `d4ad611` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] add the Vietnamese HTML deck drafted with Claude Code |
| 256 | `9622811` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] use a muted navy as the accent color of the HTML deck |
| 257 | `dc131c1` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] keep 0.5 cm between the content and the header and footer |
| 258 | `9e0ca1f` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] set the HTML deck in the Latin Modern font |
| 259 | `914e98e` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] rebuild the deck around a new storyline |
| 260 | `efc8ac8` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] show each vulnerability as short steps and move details to the notes |
| 261 | `88976a7` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] summarize every step of the Semgrep demos |
| 262 | `8669504` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] summarize every step of the OWASP ZAP demos |
| 263 | `50c95b0` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] summarize every step of the AI demos |
| 264 | `079617f` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] show Record & Playback, Data-driven and Checkpoints for each tool |
| 265 | `58d010b` | 24/11/2026 00:35 | Hồ Thùy Hương | [slides] list the demo videos with a summary of each part |
| 266 | `706baf4` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] cite the sources and papers about A05 on its slide |
| 267 | `05b4644` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] cite the sources and papers about A10 on its slide |
| 268 | `e09d342` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] cite the sources and papers about A01 on its slide |
| 269 | `670812b` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] cite the sources and papers about A06 on its slide |
| 270 | `b69034f` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] cite the sources and papers about A09 on its slide |
| 271 | `96a3887` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] cite the sources and papers about SSRF on its slide |
| 272 | `195348d` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] cite OWASP, NIST and the tool documentation |
| 273 | `5262b19` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] mask the student ID and token in the XSS screenshot |
| 274 | `f6f15d6` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] mark the main slides and add a key to show only them |
| 275 | `57dd098` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] widen the gap between the header line and the slide title |
| 276 | `f450439` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] rewrite the content around three real flaws found on EShop |
| 277 | `8cb9087` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] introduce EShop, the goals of the talk and how to apply it |
| 278 | `3261019` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] add a glossary of the terms used in the talk |
| 279 | `648a338` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] explain the three tools with an everyday comparison |
| 280 | `ea15cc2` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] explain the process and the triage labels with EShop examples |
| 281 | `58d1f58` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] explain why each tool misses the flaws |
| 282 | `6f92df7` | 24/11/2026 00:36 | Hồ Thùy Hương | [slides] add the best practices the group drew from using Semgrep |
| 283 | `45955c5` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] add the best practices the group drew from using OWASP ZAP |
| 284 | `f84d9b5` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] add the best practices the group drew from using AI |
| 285 | `4a63928` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] add the best practices the group drew from using all tools |
| 286 | `292cd15` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] list the vulnerability pages at the end of the deck |
| 287 | `b2a8a65` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] list the research papers at the end of the deck |
| 288 | `b57ddbd` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] list the tool documentation and standards at the end of the deck |
| 289 | `7a6d154` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] name the topic and the tools on the cover |
| 290 | `a739001` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] drop the member names from the cover |
| 291 | `4607ea0` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] move the course name to the footer and center the cover |
| 292 | `1c89cea` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] remove the second slide |
| 293 | `6f9eb3d` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] link the sources on the opening slide of the search box flaw |
| 294 | `28c341c` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] link the sources on the opening slide of the access control flaw |
| 295 | `de45332` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] link the sources on the opening slide of the one-dong order flaw |
| 296 | `de6a96f` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] link the sources on the opening slide of the A10, A09 and SSRF part |
| 297 | `7a03d35` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] explain what Semgrep is for and why the group chose it |
| 298 | `e56f2e1` | 24/11/2026 00:37 | Hồ Thùy Hương | [slides] explain what OWASP ZAP is for and why the group chose it |
| 299 | `79fe864` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] explain what AI is for and why the group chose it |
| 300 | `7f5d4a2` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] keep only the commands in the Semgrep install steps |
| 301 | `27e9bc5` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] reword the custom rule slide title |
| 302 | `8bf872d` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] show the commands under the Semgrep demo steps |
| 303 | `2fb7830` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] show the commands under the OWASP ZAP demo steps |
| 304 | `262a3f2` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] show the input files and commands under the AI demo steps |
| 305 | `a412ed2` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] show the commands under the A10, A09 and SSRF steps |
| 306 | `46a8a72` | 24/11/2026 00:38 | Hồ Thùy Hương | [slides] enlarge the commands and fit them to the slide |
| 307 | `3582415` | 24/11/2026 00:51 | Hồ Thùy Hương | [slides] call the three cases "lỗ hổng" instead of "vụ" |
| 308 | `d945a95` | 24/11/2026 00:51 | Hồ Thùy Hương | [slides] name the Claude Opus 5.5 model on the opening slide of the third flaw |
| 309 | `77dc30d` | 24/11/2026 00:51 | Hồ Thùy Hương | [slides] rename the unclear A10, A09 and SSRF section |
| 310 | `982c060` | 24/11/2026 00:51 | Hồ Thùy Hương | [slides] rename the headers of the A10, A09 and SSRF slides |
| 311 | `d7581f4` | 24/11/2026 00:51 | Hồ Thùy Hương | [slides] reword the title of the tool comparison slide |
| 312 | `ce8c3c0` | 24/11/2026 00:51 | Hồ Thùy Hương | [slides] split the note under the tool comparison table into two lines |
| 313 | `15c8f11` | 24/11/2026 00:52 | Hồ Thùy Hương | [slides] remove the team and AI declaration slide |
| 314 | `20ab6da` | 24/11/2026 00:54 | Hồ Thùy Hương | [slides] rename the vulnerability reference slide |
| 315 | `52f681c` | 24/11/2026 00:54 | Hồ Thùy Hương | [slides] rename the research paper slides |
| 316 | `03ebafe` | 24/11/2026 00:56 | Hồ Thùy Hương | [slides] remove the prevention column from the vulnerability reference table |
| 317 | `b9c1b28` | 24/11/2026 00:57 | Hồ Thùy Hương | [slides] fit the vulnerability reference table inside the slide |
| 318 | `40ef6a6` | 24/11/2026 01:00 | Hồ Thùy Hương | [slides] add an AI disclosure line to the reference slide |
| 319 | `b0f0410` | 24/11/2026 01:00 | Hồ Thùy Hương | [slides] rename the opening slide of the wrap-up |
| 320 | `666081a` | 24/11/2026 01:08 | Hồ Thùy Hương | [slides] spell out PoC in the glossary |
| 321 | `28678f3` | 24/11/2026 01:10 | Hồ Thùy Hương | [slides] rename the glossary slide |
| 322 | `9a2afd8` | 24/11/2026 01:10 | Hồ Thùy Hương | [slides] remove the slide on the parts of EShop |
| 323 | `8e9d6ee` | 24/11/2026 01:15 | Hồ Thùy Hương | [slides] show the OWASP Top 10 grid with the items of the group after the cover |
| 324 | `db208fe` | 24/11/2026 01:21 | Hồ Thùy Hương | [slides] export the HTML deck to PDF |
| 325 | `7b8c0a3` | 24/11/2026 01:21 | Hồ Thùy Hương | [slides] export the HTML deck to PPTX |
| 326 | `ce91985` | 24/11/2026 01:22 | Hồ Thùy Hương | [slides] remove the main slide label from the footer |
| 327 | `75a4ffb` | 24/11/2026 01:22 | Hồ Thùy Hương | [slides] align the course name on the cover to the left |
| 328 | `23535b9` | 24/11/2026 01:22 | Hồ Thùy Hương | [slides] remove the roadmap line from the goals slide |
| 329 | `b9bae3c` | 24/11/2026 01:22 | Hồ Thùy Hương | [slides] reword the last line of the tool comparison with a house |
| 330 | `a5ce5dc` | 24/11/2026 01:24 | Hồ Thùy Hương | [slides] remove the last line of the slide on why Semgrep was chosen |
| 331 | `1462bfd` | 24/11/2026 01:30 | Hồ Thùy Hương | [slides] show the Semgrep output that reports the search box flaw |
| 332 | `8f92bbb` | 24/11/2026 01:31 | Nguyễn Thị Ánh Ngọc | [scripts] correct which login lines the AI input left out |
| 333 | `7c2e93f` | 24/11/2026 01:31 | Nguyễn Thị Ánh Ngọc | [demo] drop server.js:54 from the lines missing in the AI input |
| 334 | `334f24f` | 24/11/2026 01:31 | Hồ Thùy Hương | [slides] show the AI output that reports the one-dong order flaw |
| 335 | `491381c` | 24/11/2026 01:31 | Hồ Thùy Hương | [slides] rename the fact column of the Semgrep limits table |
| 336 | `71e253f` | 24/11/2026 01:32 | Hồ Thùy Hương | [slides] remove the last line of the slide on why OWASP ZAP was chosen |
| 337 | `dbc6fc0` | 24/11/2026 01:36 | Hồ Thùy Hương | [slides] remove the run comparison from the reasons for choosing Claude |
| 338 | `e2d7713` | 24/11/2026 01:36 | Hồ Thùy Hương | [slides] remove the note about the run comparison from slide 41 |
| 339 | `74aadb5` | 24/11/2026 01:45 | Hồ Thùy Hương | [slides] state on slide 53 that SSRF was not found on EShop |
| 340 | `f1970a1` | 24/11/2026 01:45 | Hồ Thùy Hương | [slides] name the tool used for A10, A09 and SSRF on their opening slide |
| 341 | `de07767` | 24/11/2026 01:45 | Hồ Thùy Hương | [slides] name the tool in the headers of the A10, A09 and SSRF slides |
| 342 | `c88ed8d` | 24/11/2026 01:45 | Hồ Thùy Hương | [slides] remove the slide on applying the steps to another project |
| 343 | `77e3e2a` | 24/11/2026 02:05 | Hồ Thùy Hương | [slides] open the second flaw with its class instead of the result |
| 344 | `89da0bc` | 24/11/2026 02:05 | Hồ Thùy Hương | [slides] move the access control results after the ZAP evidence |
| 345 | `874b0b5` | 24/11/2026 02:05 | Hồ Thùy Hương | [slides] explain what an access control flaw is and what to ask |
| 346 | `25a9f2c` | 24/11/2026 02:05 | Hồ Thùy Hương | [slides] show where the sign of an access control flaw is |
| 347 | `e5cf119` | 24/11/2026 02:05 | Hồ Thùy Hương | [slides] compare the three tools for access control flaws |
| 348 | `45e9d01` | 24/11/2026 02:06 | Hồ Thùy Hương | [slides] show where to look for access control flaws on EShop |
| 349 | `93370ab` | 24/11/2026 02:13 | Hồ Thùy Hương | [slides] remove the last line of the slide comparing the tools |
| 350 | `09d4f7e` | 24/11/2026 02:13 | Hồ Thùy Hương | [slides] derive the criteria for an access control testing tool from OWASP and papers |
| 351 | `e93b940` | 24/11/2026 02:13 | Hồ Thùy Hương | [slides] compare candidate tools with the criteria and derive the choice |
| 352 | `027ef4a` | 24/11/2026 02:14 | Hồ Thùy Hương | [slides] remove the slide on why OWASP ZAP was chosen |
| 353 | `4361a3d` | 24/11/2026 02:14 | Hồ Thùy Hương | [slides] add the OWASP testing guide to the references |
| 354 | `4222497` | 24/11/2026 02:19 | Hồ Thùy Hương | [slides] explain the paper marks under the tool criteria |
| 355 | `40e6d16` | 24/11/2026 02:22 | Hồ Thùy Hương | [slides] rename the slide on where to look on EShop |
| 356 | `21cb3d7` | 24/11/2026 02:22 | Hồ Thùy Hương | [slides] show the expected answer of each route on its own slide |
| 357 | `61584ac` | 24/11/2026 02:22 | Hồ Thùy Hương | [slides] explain why the search starts from the list of routes |
| 358 | `8fdbd7e` | 24/11/2026 02:22 | Hồ Thùy Hương | [slides] show how the 31 routes are narrowed down |
| 359 | `a29d0d2` | 24/11/2026 02:23 | Hồ Thùy Hương | [slides] add the OWASP entry point test to the references |
| 360 | `2667830` | 24/11/2026 02:23 | Hồ Thùy Hương | [slides] use the deck link style on the reason lists |
| 361 | `37bfa4c` | 24/11/2026 02:23 | Hồ Thùy Hương | [slides] drop the lone step number on the starting point slide |
| 362 | `d3e52a4` | 24/11/2026 02:25 | Hồ Thùy Hương | [slides] remove the last line of the expected answer slide |
| 363 | `7eecd38` | 24/11/2026 02:33 | Hồ Thùy Hương | [slides] open the first flaw with its class instead of the result |
| 364 | `93f7631` | 24/11/2026 02:33 | Hồ Thùy Hương | [slides] move the injection results after the proof of concept |
| 365 | `5368db2` | 24/11/2026 02:33 | Hồ Thùy Hương | [slides] explain what injection is and what to ask |
| 366 | `7de145e` | 24/11/2026 02:33 | Hồ Thùy Hương | [slides] show where the sign of an injection flaw is |
| 367 | `77ede94` | 24/11/2026 02:34 | Hồ Thùy Hương | [slides] add the injection sources to the references |
| 368 | `2f0ae32` | 24/11/2026 02:34 | Hồ Thùy Hương | [slides] derive the criteria of an injection tool from OWASP and papers |
| 369 | `5418c1e` | 24/11/2026 02:34 | Hồ Thùy Hương | [slides] derive the tool for injection from several candidates |
| 370 | `223e0a7` | 24/11/2026 02:35 | Hồ Thùy Hương | [slides] remove the Semgrep purpose slide |
| 371 | `c04ca25` | 24/11/2026 02:35 | Hồ Thùy Hương | [slides] explain why the injection search starts where data enters a command |
| 372 | `124c10f` | 24/11/2026 02:35 | Hồ Thùy Hương | [slides] narrow down the places to review for injection |
| 373 | `2f373fd` | 24/11/2026 02:35 | Hồ Thùy Hương | [slides] show the correct code for each place to review |
| 374 | `8a519fb` | 24/11/2026 02:36 | Hồ Thùy Hương | [slides] fix the text size and lone line breaks on the injection slides |
| 375 | `98fb2d2` | 24/11/2026 02:37 | Hồ Thùy Hương | [slides] open the third flaw with its class instead of the result |
| 376 | `390d4ec` | 24/11/2026 02:37 | Hồ Thùy Hương | [slides] move the 1 dong order result after the AI output |
| 377 | `68c6de3` | 24/11/2026 02:37 | Hồ Thùy Hương | [slides] explain what a business logic flaw is and what to ask |
| 378 | `6965f34` | 24/11/2026 02:37 | Hồ Thùy Hương | [slides] use the requirement and code slide as the sign of a business logic flaw |
| 379 | `4bf82a2` | 24/11/2026 02:37 | Hồ Thùy Hương | [slides] add the business logic sources to the references |
| 380 | `3bc4088` | 24/11/2026 02:38 | Hồ Thùy Hương | [slides] derive the criteria of a business logic tool from OWASP and papers |
| 381 | `7a4bd59` | 24/11/2026 02:38 | Hồ Thùy Hương | [slides] derive the tool for business logic flaws from several candidates |
| 382 | `efc342b` | 24/11/2026 02:38 | Hồ Thùy Hương | [slides] remove the AI purpose slide |
| 383 | `cc00458` | 24/11/2026 02:39 | Hồ Thùy Hương | [slides] explain why the business logic search starts from the requirements |
| 384 | `bb4f846` | 24/11/2026 02:39 | Hồ Thùy Hương | [slides] narrow down the requirements to compare with the code |
| 385 | `0db0596` | 24/11/2026 02:39 | Hồ Thùy Hương | [slides] state the expected server behavior for each requirement |
| 386 | `5a50fd4` | 24/11/2026 02:39 | Hồ Thùy Hương | [slides] keep only what the sources state in the business logic tool table |
| 387 | `5fa39aa` | 24/11/2026 02:40 | Hồ Thùy Hương | [slides] fix lone line breaks and the paper footnote on the business logic slides |
| 388 | `26ecdff` | 24/11/2026 03:13 | Hồ Thùy Hương | [slides] remove the last line of the injection tool choice slide |
| 389 | `d2c2cc1` | 24/11/2026 03:13 | Hồ Thùy Hương | [slides] remove the last line of the business logic tool choice slide |
| 390 | `002f8ed` | 24/11/2026 03:16 | Hồ Thùy Hương | [slides] export the updated HTML deck to PDF |
| 391 | `b5cf1dc` | 24/11/2026 03:16 | Hồ Thùy Hương | [slides] export the updated HTML deck to PPTX |
| 392 | `355cbc9` | 24/11/2026 03:24 | Hồ Thùy Hương | [demo] add ZAP demo clips with burned-in step subtitles to W10 |
| 393 | `7da3c17` | 24/11/2026 03:31 | Hồ Thùy Hương | [demo] match the ZAP clip subtitles to the highlighted lines in d03, d05-2 and d08-3 |
| 394 | `6d09e82` | 24/11/2026 03:32 | Hồ Thùy Hương | [demo] remove the editing notes from the d01-3 and d02 subtitles |
| 395 | `db40f65` | 24/11/2026 14:39 | Hồ Thùy Hương | [slides] replace the triage sprint on slide 80 with the class quiz |
| 396 | `9509bde` | 24/11/2026 14:39 | Hồ Thùy Hương | [slides] rename the activity to quiz on the summary slide and in the label notes |
| 397 | `1eeda60` | 24/11/2026 14:39 | Hồ Thùy Hương | [slides] move the unofficial decks to draft |
| 398 | `0d88962` | 24/11/2026 14:40 | Hồ Thùy Hương | [slides] export the deck with the quiz slide to PDF |
| 399 | `a8a53d3` | 24/11/2026 14:40 | Hồ Thùy Hương | [slides] export the deck with the quiz slide to PPTX |
| 400 | `e6bbefe` | 24/11/2026 14:40 | Hồ Thùy Hương | [slides] describe the current deck and the draft folder in the slides readme |
| 401 | `2e7b231` | 24/11/2026 14:43 | Hồ Thùy Hương | [slides] remove the quiz topic list from slide 80 |
| 402 | `6b4c3f6` | 24/11/2026 14:43 | Hồ Thùy Hương | [slides] rename the folder of the unofficial decks from draft to archive |
| 403 | `517e245` | 24/11/2026 14:43 | Hồ Thùy Hương | [slides] rewrite section 5.6 of the presentation script for the class quiz |
| 404 | `7e3ba0a` | 24/11/2026 14:44 | Hồ Thùy Hương | [slides] export the deck with the shorter quiz slide to PDF |
| 405 | `88f4a99` | 24/11/2026 14:44 | Hồ Thùy Hương | [slides] export the deck with the shorter quiz slide to PPTX |
| 406 | `ab25b3d` | 24/11/2026 14:50 | Hồ Thùy Hương | [slides] move semgrep --test to the data-driven step on slide 23 |
| 407 | `31cf10f` | 24/11/2026 14:50 | Hồ Thùy Hương | [slides] use --error as the Semgrep checkpoint on slide 23 |
| 408 | `ce2ed2a` | 24/11/2026 14:50 | Hồ Thùy Hương | [slides] remove the last line of slide 23 |
| 409 | `1a0c744` | 24/11/2026 14:50 | Hồ Thùy Hương | [slides] export the deck with the updated slide 23 to PDF |
| 410 | `0e03bbe` | 24/11/2026 14:50 | Hồ Thùy Hương | [slides] export the deck with the updated slide 23 to PPTX |
| 411 | `5e82991` | 24/11/2026 14:52 | Hồ Thùy Hương | [demo] mark the Semgrep checkpoint item of the video script as settled |
| 412 | `2de0120` | 24/11/2026 15:14 | Nguyễn Thị Ánh Ngọc | [slides] rewrite the presentation script for the 86-slide HTML deck |
| 413 | `23bccd0` | 24/11/2026 15:31 | Nguyễn Thị Ánh Ngọc | [slides] match the activity script to the 8-question Kahoot quiz |
| 414 | `f2b07b6` | 24/11/2026 15:31 | Nguyễn Thị Ánh Ngọc | [activity] describe the Kahoot quiz as the in-class activity |
| 415 | `20a1def` | 24/11/2026 15:31 | Nguyễn Thị Ánh Ngọc | [docs] update the activity entries in the project README |
| 416 | `a905813` | 24/11/2026 15:31 | Nguyễn Thị Ánh Ngọc | [activity] replace the web version with the Kahoot quiz in section 0 |
| 417 | `343a130` | 24/11/2026 15:31 | Nguyễn Thị Ánh Ngọc | [activity] re-export the worksheet and answer key to PDF |
| 418 | `d570f71` | 24/11/2026 16:23 | Nguyễn Thị Ánh Ngọc | [slides] move the old decks and their build sources to archive/ |
| 419 | `dfcb544` | 24/11/2026 16:23 | Nguyễn Thị Ánh Ngọc | [activity] move the web version of the triage sprint to archive/ |
| 420 | `21035ab` | 24/11/2026 16:23 | Nguyễn Thị Ánh Ngọc | [docs] describe archive/ and update the folder map |
| 421 | `76c1d6d` | 24/11/2026 16:50 | Nguyễn Thị Ánh Ngọc | [admin] set up week-10 workspace |
| 422 | `f12303c` | 24/11/2026 18:44 | Hồ Thùy Hương | [demo] add the assembled ZAP demo video to W10 |
| 423 | `93657af` | 24/11/2026 18:58 | Hồ Thùy Hương | [slides] add the YouTube playlist link to the demo video slides |
| 424 | `d26047f` | 24/11/2026 18:58 | Hồ Thùy Hương | [slides] merge the three demo video slides into one |
| 425 | `8abdfbe` | 24/11/2026 18:58 | Hồ Thùy Hương | [slides] shorten the title of the demo video slide |
| 426 | `6981479` | 24/11/2026 18:58 | Hồ Thùy Hương | [slides] remove the limitation row from the demo video slide |
| 427 | `ff21a22` | 24/11/2026 18:59 | Hồ Thùy Hương | [slides] export the deck with the merged demo video slide to PDF |
| 428 | `c145f85` | 24/11/2026 18:59 | Hồ Thùy Hương | [slides] export the deck with the merged demo video slide to PPTX |
| 429 | `9e39955` | 24/11/2026 19:03 | Hồ Thùy Hương | [demo] remove the ZAP demo videos from W10 |
| 430 | `ba18ac2` | 24/11/2026 22:58 | Nguyễn Thị Ánh Ngọc | [slides] update the slide numbers in the script to the 84-slide deck |
| 431 | `3f8d178` | 25/11/2026 00:34 | Nguyễn Thị Ánh Ngọc | [slides] correct the Q&A answer on how the one-dong order flaw was found |
| 432 | `06b7692` | 25/11/2026 01:43 | Nguyễn Thị Ánh Ngọc | [ai] add reusable skills for triage, spec review, PoC and fix drafts |
| 433 | `45e1dc0` | 25/11/2026 01:53 | Nguyễn Thị Ánh Ngọc | [ai] set medium effort in the skills so they run within the demo time |
| 434 | `0366e8a` | 25/11/2026 08:12 | Hồ Thùy Hương | [slides] add the theory video summary to the video slide |
| 435 | `6b77920` | 25/11/2026 08:12 | Hồ Thùy Hương | [slides] rename the video slide to the playlist of theory and demo videos |
| 436 | `8df15cb` | 25/11/2026 08:12 | Hồ Thùy Hương | [slides] use the term test case on the video slide |
| 437 | `283b075` | 25/11/2026 08:46 | Nguyễn Thị Ánh Ngọc | [ai] keep the skills general and document stored values in PoC cases |
| 438 | `0eedb7f` | 25/11/2026 08:46 | Nguyễn Thị Ánh Ngọc | [slides] explain A09 as missing logging and alerting in the script |
| 439 | `0b8d673` | 26/11/2026 13:52 | Nguyễn Thị Ánh Ngọc | [slides] add a script that exports an HTML deck to PDF and PPTX |
| 440 | `1443990` | 26/11/2026 13:52 | Nguyễn Thị Ánh Ngọc | [slides] add a backup deck that covers the shared theory part before the demo |
| 441 | `76c854e` | 26/11/2026 13:52 | Nguyễn Thị Ánh Ngọc | [slides] export the backup deck to PDF |
| 442 | `34073f0` | 26/11/2026 13:52 | Nguyễn Thị Ánh Ngọc | [slides] export the backup deck to PPTX |
| 443 | `e2398b0` | 26/11/2026 13:52 | Nguyễn Thị Ánh Ngọc | [slides] describe the backup deck and the export script in the README |
| 444 | `efb53f2` | 26/11/2026 15:27 | Nguyễn Thị Ánh Ngọc | [slides] shorten the theory part of the backup deck and remove overlap with the demo |
| 445 | `8c6b921` | 26/11/2026 15:27 | Nguyễn Thị Ánh Ngọc | [slides] re-export the backup deck to PDF |
| 446 | `5c1425e` | 26/11/2026 15:27 | Nguyễn Thị Ánh Ngọc | [slides] re-export the backup deck to PPTX |
| 447 | `f5d55d1` | 26/11/2026 15:27 | Nguyễn Thị Ánh Ngọc | [slides] update the backup deck description in the README |
| 448 | `d46172b` | 26/11/2026 22:26 | Hồ Thùy Hương | [slides] show the server.js code of lines 344 and 494 as an image on slide 32 |
| 449 | `98705a6` | 26/11/2026 22:26 | Hồ Thùy Hương | [slides] use the same code image on slide 39 of the backup deck |
| 450 | `abc9cfb` | 26/11/2026 22:26 | Hồ Thùy Hương | [slides] export the deck with the code image on slide 32 to PDF |
| 451 | `076e739` | 26/11/2026 22:26 | Hồ Thùy Hương | [slides] export the deck with the code image on slide 32 to PPTX |
| 452 | `04aca4d` | 26/11/2026 22:27 | Hồ Thùy Hương | [slides] export the backup deck with the code image on slide 39 to PDF |
| 453 | `7ade0a6` | 26/11/2026 22:27 | Hồ Thùy Hương | [slides] export the backup deck with the code image on slide 39 to PPTX |
| 454 | `6578893` | 26/11/2026 22:34 | Hồ Thùy Hương | [slides] move the style of the video tables into the page style |
| 455 | `01b1383` | 26/11/2026 22:34 | Hồ Thùy Hương | [slides] export the deck with the playlist video slide to PDF |
| 456 | `843da94` | 26/11/2026 22:34 | Hồ Thùy Hương | [slides] export the deck with the playlist video slide to PPTX |
| 457 | `06c4426` | 26/11/2026 22:58 | Hồ Thùy Hương | [slides] draw the baseline scan and its two parts on slide 41 |
| 458 | `325b44d` | 26/11/2026 22:58 | Hồ Thùy Hương | [slides] use the same baseline diagram on slide 48 of the backup deck |
| 459 | `a6041ab` | 26/11/2026 22:58 | Hồ Thùy Hương | [slides] export the deck with the baseline diagram on slide 41 to PDF |
| 460 | `ab6b82f` | 26/11/2026 22:58 | Hồ Thùy Hương | [slides] export the deck with the baseline diagram on slide 41 to PPTX |
| 461 | `4847e88` | 26/11/2026 22:58 | Hồ Thùy Hương | [slides] export the backup deck with the baseline diagram on slide 48 to PDF |
| 462 | `8c6fe41` | 26/11/2026 22:58 | Hồ Thùy Hương | [slides] export the backup deck with the baseline diagram on slide 48 to PPTX |
| 463 | `e5b6d90` | 26/11/2026 22:59 | Hồ Thùy Hương | [slides] draw the baseline diagram connectors as shapes on slide 41 |
| 464 | `262ca34` | 26/11/2026 22:59 | Hồ Thùy Hương | [slides] draw the baseline diagram connectors as shapes on slide 48 of the backup deck |
| 465 | `44b550e` | 26/11/2026 22:59 | Hồ Thùy Hương | [slides] export the deck with the baseline diagram connectors to PDF |
| 466 | `01d735e` | 26/11/2026 22:59 | Hồ Thùy Hương | [slides] export the deck with the baseline diagram connectors to PPTX |
| 467 | `4e28741` | 26/11/2026 22:59 | Hồ Thùy Hương | [slides] export the backup deck with the baseline diagram connectors to PDF |
| 468 | `90d8776` | 26/11/2026 23:00 | Hồ Thùy Hương | [slides] export the backup deck with the baseline diagram connectors to PPTX |
| 469 | `187cb7d` | 26/11/2026 23:09 | Hồ Thùy Hương | [slides] move the three API listing slides after the baseline analysis |
| 470 | `11687ba` | 26/11/2026 23:09 | Hồ Thùy Hương | [slides] move the three API listing slides after the baseline analysis in the backup deck |
| 471 | `ed7db3d` | 26/11/2026 23:09 | Hồ Thùy Hương | [slides] update the ZAP slide numbers in the script after the reorder |
| 472 | `852045e` | 26/11/2026 23:09 | Hồ Thùy Hương | [slides] export the reordered deck to PDF |
| 473 | `2995441` | 26/11/2026 23:10 | Hồ Thùy Hương | [slides] export the reordered deck to PPTX |
| 474 | `c3b6d77` | 26/11/2026 23:10 | Hồ Thùy Hương | [slides] export the reordered backup deck to PDF |
| 475 | `ce859c0` | 26/11/2026 23:10 | Hồ Thùy Hương | [slides] export the reordered backup deck to PPTX |
| 476 | `9be0d0c` | 26/11/2026 23:30 | Hồ Thùy Hương | [slides] show requests and responses in both directions on slide 35 |
| 477 | `c61c5db` | 26/11/2026 23:30 | Hồ Thùy Hương | [slides] show requests and responses in both directions on slide 42 of the backup deck |
| 478 | `d66706c` | 26/11/2026 23:30 | Hồ Thùy Hương | [slides] export the deck with the two-way ZAP diagram to PDF |
| 479 | `15f95e1` | 26/11/2026 23:31 | Hồ Thùy Hương | [slides] export the deck with the two-way ZAP diagram to PPTX |
| 480 | `ab2ed37` | 26/11/2026 23:31 | Hồ Thùy Hương | [slides] export the backup deck with the two-way ZAP diagram to PDF |
| 481 | `3e1782b` | 26/11/2026 23:31 | Hồ Thùy Hương | [slides] export the backup deck with the two-way ZAP diagram to PPTX |
| 482 | `cb05184` | 27/11/2026 01:03 | Hồ Thùy Hương | [admin] add the ZAP baseline scan of the admin site |
| 483 | `1a0698d` | 27/11/2026 01:03 | Hồ Thùy Hương | [admin] triage the alerts of the admin site baseline scan |
| 484 | `d5cda9f` | 27/11/2026 01:03 | Hồ Thùy Hương | [slides] add the admin site baseline scan to slides 37, 38 and 48 |
| 485 | `9a1289d` | 27/11/2026 01:03 | Hồ Thùy Hương | [slides] add the admin site baseline scan to slides 44, 45 and 55 of the backup deck |
| 486 | `397deca` | 27/11/2026 01:03 | Hồ Thùy Hương | [slides] export the deck with the admin site scan to PDF |
| 487 | `563669f` | 27/11/2026 01:03 | Hồ Thùy Hương | [slides] export the deck with the admin site scan to PPTX |
| 488 | `8b38f84` | 27/11/2026 01:03 | Hồ Thùy Hương | [slides] export the backup deck with the admin site scan to PDF |
| 489 | `efa1d14` | 27/11/2026 01:03 | Hồ Thùy Hương | [slides] export the backup deck with the admin site scan to PPTX |
| 490 | `49dc228` | 27/11/2026 01:04 | Hồ Thùy Hương | [slides] shorten the scan line on slide 37 so it fits |
| 491 | `5cf04e4` | 27/11/2026 01:04 | Hồ Thùy Hương | [slides] shorten the scan line on slide 44 of the backup deck so it fits |
| 492 | `28d0a11` | 27/11/2026 01:04 | Hồ Thùy Hương | [slides] export the deck with the shorter scan line to PDF |
| 493 | `0cebb02` | 27/11/2026 01:04 | Hồ Thùy Hương | [slides] export the deck with the shorter scan line to PPTX |
| 494 | `1d7eb95` | 27/11/2026 01:04 | Hồ Thùy Hương | [slides] export the backup deck with the shorter scan line to PDF |
| 495 | `46e057d` | 27/11/2026 01:04 | Hồ Thùy Hương | [slides] export the backup deck with the shorter scan line to PPTX |
| 496 | `6962949` | 27/11/2026 01:06 | Hồ Thùy Hương | [slides] say where and when to run the baseline scan on slide 37 |
| 497 | `2c4bfbf` | 27/11/2026 01:06 | Hồ Thùy Hương | [slides] say where and when to run the baseline scan on slide 44 of the backup deck |
| 498 | `ec97422` | 27/11/2026 01:08 | Hồ Thùy Hương | [report] add the admin panel baseline scan to User_Guide |
| 499 | `1732061` | 27/11/2026 01:08 | Hồ Thùy Hương | [slides] say who finds each access-control bug on slides 45 and 48 |
| 500 | `e673a19` | 27/11/2026 01:08 | Hồ Thùy Hương | [slides] say who finds each access-control bug on slides 52 and 55 of the backup deck |
| 501 | `432f4a7` | 27/11/2026 01:12 | Hồ Thùy Hương | [report] update the last-updated date of User_Guide |
| 502 | `d79bf3b` | 27/11/2026 01:12 | Hồ Thùy Hương | [report] re-export User_Guide PDF with the admin panel baseline scan |
| 503 | `ba9455a` | 27/11/2026 01:36 | Hồ Thùy Hương | [slides] call the group's checks rules in the title of slide 45 |
| 504 | `068b4b1` | 27/11/2026 01:36 | Hồ Thùy Hương | [slides] call the group's checks rules in the title of slide 52 of the backup deck |
| 505 | `46f2af2` | 27/11/2026 01:37 | Hồ Thùy Hương | [slides] drop the Windows Git Bash line from slide 37 |
| 506 | `4b8eaa5` | 27/11/2026 01:37 | Hồ Thùy Hương | [slides] drop the Windows Git Bash line from slide 44 of the backup deck |
| 507 | `eb4a02f` | 27/11/2026 02:15 | Hồ Thùy Hương | [zap] add passive rules for BOLA, BFLA, reset_token and database errors |
| 508 | `6ebfd87` | 27/11/2026 02:15 | Hồ Thùy Hương | [zap] refresh the saved before and after runs with the new rules |
| 509 | `6804820` | 27/11/2026 02:26 | Hồ Thùy Hương | [zap] revert the refreshed saved runs with the new rules |
| 510 | `fc01755` | 27/11/2026 02:26 | Hồ Thùy Hương | [zap] revert the passive rules for BOLA, BFLA, reset_token and database errors |
| 511 | `41d5351` | 27/11/2026 18:14 | Trần Thanh An | [admin] add An week-10 note |
| 512 | `9b7d0cb` | 27/11/2026 18:14 | Trần Thanh An | [admin] add An week-10 prompt log |
| 513 | `1834922` | 27/11/2026 18:14 | Trần Thanh An | [admin] add An week-10 video timeline and subtitles |
| 514 | `373d1cd` | 27/11/2026 18:14 | Trần Thanh An | [admin] add slide feedback to An week-10 note |
| 515 | `470dbfd` | 27/11/2026 18:29 | Trần Thanh An | [admin] add An week-10 video timeline and subtitles |
| 516 | `ab3c2b6` | 27/11/2026 18:30 | Trần Thanh An | [admin] update An week-10 prompt log |
| 517 | `665932c` | 27/11/2026 20:21 | Hồ Thùy Hương | [admin] add Hương week-10 note |
| 518 | `3277968` | 27/11/2026 20:21 | Hồ Thùy Hương | [admin] add Hương week-10 prompt log |
| 519 | `a3e67ae` | 27/11/2026 21:03 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-10 note and prompt log |
| 520 | `730b856` | 27/11/2026 21:03 | Nguyễn Thị Ánh Ngọc | [admin] add the week-10 report and AI usage declaration |
| 521 | `6ceda46` | 27/11/2026 21:03 | Nguyễn Thị Ánh Ngọc | [admin] export the week-10 files to PDF |
| 522 | `2e54fea` | 27/11/2026 21:04 | Nguyễn Thị Ánh Ngọc | [admin] add the week-10 git commit log |
| 523 | `15ec3c0` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] add the AI video timelines and subtitles to Ngoc week-10 evidence |
| 524 | `25ceaf7` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] add the Kahoot quiz to Ngoc week-10 evidence |
| 525 | `ac6dcff` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] add the skill trial results to Ngoc week-10 evidence |
| 526 | `ec12a37` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] add the trial talk with the lab instructor to Ngoc week-10 evidence |
| 527 | `42118ea` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] correct the clip recording note and list Ngoc evidence in the week-10 files |
| 528 | `20933a1` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] update Ngoc week-10 prompt log |
| 529 | `e586f9e` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] re-export the week-10 files to PDF |
| 530 | `9e295c3` | 27/11/2026 21:47 | Nguyễn Thị Ánh Ngọc | [admin] update the week-10 git commit log |
| 531 | `6df79d4` | 28/11/2026 19:56 | Hồ Thùy Hương | [slides] add English names and an example to each injection type on the Injection slide |
| 532 | `cb36057` | 28/11/2026 19:57 | Hồ Thùy Hương | [slides] name the papers cited on the Injection tool-criteria slide |
| 533 | `d3ffeb1` | 28/11/2026 19:57 | Hồ Thùy Hương | [slides] list the six places left after filtering and say why each needs a closer look |
| 534 | `3da2d7e` | 28/11/2026 19:58 | Hồ Thùy Hương | [slides] say search keyword instead of keyword on the safe-code slide |
| 535 | `7f0c101` | 28/11/2026 19:59 | Hồ Thùy Hương | [slides] name the line-144 bug and show its code on the OWASP-ruleset slide |
| 536 | `8ac1991` | 28/11/2026 20:01 | Hồ Thùy Hương | [slides] explain the test labels on the rule-testing slide and show the real test output |
| 537 | `c6c28ee` | 28/11/2026 20:02 | Hồ Thùy Hương | [slides] add an example to each access-control type on the BAC slide |
| 538 | `1a0f789` | 28/11/2026 20:03 | Hồ Thùy Hương | [slides] name the papers cited on the access-control tool-criteria slide |
| 539 | `1fd3394` | 28/11/2026 20:04 | Hồ Thùy Hương | [slides] say why the 17 routes need an access-control check |
| 540 | `3eeb5e7` | 28/11/2026 20:06 | Hồ Thùy Hương | [slides] name each access-control bug on the ZAP evidence slide |
| 541 | `aa9d452` | 28/11/2026 20:07 | Hồ Thùy Hương | [slides] say what the label is on the ZAP data-driven slide and show the real run |
| 542 | `bb8dd26` | 28/11/2026 20:08 | Hồ Thùy Hương | [slides] name the label and the bug on the ZAP checkpoint slide |
| 543 | `cb939b8` | 28/11/2026 20:08 | Hồ Thùy Hương | [slides] say access-control bugs instead of five bugs in the baseline-analysis title |
| 544 | `44c7de4` | 28/11/2026 20:12 | Hồ Thùy Hương | [slides] add a slide on writing the ZAP rule from the output a tester needs |
| 545 | `b7fc8a8` | 28/11/2026 20:13 | Hồ Thùy Hương | [slides] add a slide on where to get ZAP rules and how to customize one for EShop |
| 546 | `66badc6` | 28/11/2026 20:13 | Hồ Thùy Hương | [slides] mark the backup deck as the official deck in the slides README |
| 547 | `b684c5a` | 28/11/2026 20:16 | Hồ Thùy Hương | [slides] show the recorded admin request on the ZAP record-and-playback slide |
| 548 | `9e5d2d7` | 28/11/2026 20:17 | Hồ Thùy Hương | [slides] add an example to each ZAP feature on the ZAP-in-the-middle slide |
| 549 | `39514c6` | 28/11/2026 20:18 | Hồ Thùy Hương | [slides] show the real after-fix run and name the fixed bugs on the ZAP re-test slide |
| 550 | `adde131` | 28/11/2026 20:19 | Hồ Thùy Hương | [slides] show the real ZAP version output on the install slide |
| 551 | `4d5c785` | 28/11/2026 20:19 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 552 | `af8f821` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: explain the test labels on the rule-testing slide and show the real test output |
| 553 | `f854e42` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: name the line-144 bug and show its code on the OWASP-ruleset slide |
| 554 | `faee7c0` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: say search keyword instead of keyword on the safe-code slide |
| 555 | `3847f04` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: list the six places left after filtering and say why each needs a closer look |
| 556 | `911a6e3` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: name the papers cited on the Injection tool-criteria slide |
| 557 | `e6eabb2` | 28/11/2026 20:24 | Hồ Thùy Hương | [slides] revert: add English names and an example to each injection type on the Injection slide |
| 558 | `a0158aa` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] write the counts as digits on the BAC types slide |
| 559 | `13cfe4f` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the BAC signs slide |
| 560 | `867efbd` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the BAC tool-criteria slide |
| 561 | `2ab225c` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the BAC tool-choice slide |
| 562 | `f54f88b` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the ZAP overview slide |
| 563 | `0002e64` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the baseline-scan slide |
| 564 | `2a3f55d` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the baseline-analysis slide |
| 565 | `6f42ff2` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the BAC starting-point slide |
| 566 | `d4f037f` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the route-filtering slide |
| 567 | `8c13745` | 28/11/2026 20:38 | Hồ Thùy Hương | [slides] retitle the expected-answer slide |
| 568 | `2156d14` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] explain Record and Playback on the ZAP record-and-playback slide |
| 569 | `76098c8` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] explain checkpoints on the ZAP checkpoint slide |
| 570 | `60b7d09` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] explain data-driven testing on the ZAP data-driven slide |
| 571 | `67fb00f` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP rule set-up slide |
| 572 | `4dde8bd` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP rule-sources slide |
| 573 | `dd45249` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP evidence slide |
| 574 | `ccb1d53` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the BAC results slide |
| 575 | `f306652` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the BAC fix slide |
| 576 | `0137f17` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP limits slide |
| 577 | `8db5d7e` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] retitle the ZAP best-practice slide |
| 578 | `d5550d0` | 28/11/2026 20:39 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 579 | `d467126` | 28/11/2026 20:40 | Hồ Thùy Hương | [slides] crop the History screenshot itself on the record-and-playback slide |
| 580 | `6dc357d` | 28/11/2026 20:40 | Hồ Thùy Hương | [slides] re-export the official deck after the slide 49 image fix |
| 581 | `c7bb009` | 28/11/2026 21:53 | Hồ Thùy Hương | [slides] turn the BAC types slide into an overview with the full names |
| 582 | `31b7182` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] add a slide for BFLA |
| 583 | `af2af0d` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] add a slide for BOLA |
| 584 | `06fdb52` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] add a slide for BOPLA |
| 585 | `5d38ff0` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] add a slide on where access-control signs show up |
| 586 | `3727b29` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] caption each code image with what is missing instead of line numbers |
| 587 | `c013c00` | 28/11/2026 21:54 | Hồ Thùy Hương | [slides] drop the at-runtime box from the code-signs slide |
| 588 | `98b6045` | 28/11/2026 22:01 | Hồ Thùy Hương | [slides] revert: add a slide for BOPLA |
| 589 | `d7f08b3` | 28/11/2026 22:01 | Hồ Thùy Hương | [slides] revert: add a slide for BOLA |
| 590 | `18978ab` | 28/11/2026 22:01 | Hồ Thùy Hương | [slides] revert: add a slide for BFLA |
| 591 | `06b4144` | 28/11/2026 22:02 | Hồ Thùy Hương | [slides] put the 3 access-control types on the BAC definition slide without a table |
| 592 | `7625a4b` | 28/11/2026 22:02 | Hồ Thùy Hương | [slides] drop the closing line of the code-signs slide |
| 593 | `0bca313` | 28/11/2026 22:02 | Hồ Thùy Hương | [slides] update the official deck size in the slides README |
| 594 | `a57dbe3` | 28/11/2026 22:02 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 595 | `09bc183` | 28/11/2026 22:33 | Hồ Thùy Hương | [slides] explain the baseline-scan flags |
| 596 | `1ef2143` | 28/11/2026 22:33 | Hồ Thùy Hương | [slides] add the Windows and macOS note to the baseline-scan command |
| 597 | `ff6e7b9` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] reword why the 17 routes need checking and drop the remaining-routes line |
| 598 | `8b33e6f` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] shorten the lead of the expected-result slide |
| 599 | `a644b57` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] say where to copy the token on the record-and-playback slide |
| 600 | `04f9bb0` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] drop the bug number on the record-and-playback slide |
| 601 | `f20779a` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] rewrite the checkpoint guide without the group script, over 2 slides |
| 602 | `da97173` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] rewrite the data-driven guide with the ZAP Fuzzer, over 2 slides |
| 603 | `16e814c` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] add a slide on why ZAP needs a custom rule |
| 604 | `49e0d84` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] rewrite the rule set-up as a step-by-step guide, over 2 slides |
| 605 | `eb02c75` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] turn the rule-sources slide into sources plus running the rule from a plan |
| 606 | `38b19c3` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] drop the BAC types-results slide |
| 607 | `69bc66e` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] rewrite the fix slide without the group patch and script |
| 608 | `e1ee7e2` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] say best practices in the ZAP best-practice title |
| 609 | `8d4e8d0` | 28/11/2026 22:34 | Hồ Thùy Hương | [slides] update the official deck size in the slides README |
| 610 | `2da01e3` | 28/11/2026 22:35 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 611 | `d4d0e4a` | 28/11/2026 22:51 | Hồ Thùy Hương | [slides] explain the Fuzzer on the data-driven slide |
| 612 | `90be094` | 28/11/2026 22:51 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 613 | `e0a70a5` | 28/11/2026 23:09 | Trần Thanh An | [slides] define SQL injection and XSS with EShop examples on slides 16-18 of the backup deck |
| 614 | `efdc519` | 28/11/2026 23:09 | Trần Thanh An | [slides] move the Injection approach before the tool choice and add worked examples on slides 19-23 of the backup deck |
| 615 | `7effd00` | 28/11/2026 23:09 | Trần Thanh An | [slides] add the tester output slide and name papers P1 and P10 on slides 24-26 of the backup deck |
| 616 | `0fd152d` | 28/11/2026 23:09 | Trần Thanh An | [slides] explain built-in rules, rule structure and rule tests on slides 27-37 of the backup deck |
| 617 | `f62d954` | 28/11/2026 23:09 | Trần Thanh An | [slides] add PoC and fix evidence to the Injection results and the A10 slide of the backup deck |
| 618 | `f055d6e` | 28/11/2026 23:09 | Trần Thanh An | [slides] re-export the backup deck to PDF and PPTX |
| 619 | `8c58e7b` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] add a slide on what a ZAP rule is |
| 620 | `411375b` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] add a slide on when a ZAP rule is needed |
| 621 | `b8fd49e` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] move the rule-sources slide next to the when-to-set-up slide |
| 622 | `09ff3d0` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] keep only built-in rules on the sources slide and give running the rule from a plan its own slide |
| 623 | `5dea614` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] update the official deck size in the slides README |
| 624 | `20b1ed3` | 28/11/2026 23:42 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 625 | `879de92` | 28/11/2026 23:43 | Hồ Thùy Hương | [slides] swap the rule-sources and rule set-up slides |
| 626 | `793e60e` | 28/11/2026 23:43 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 627 | `937b92e` | 28/11/2026 23:51 | Hồ Thùy Hương | [slides] number the steps of the run-rule slide from 1 |
| 628 | `1934460` | 28/11/2026 23:52 | Hồ Thùy Hương | [slides] drop the run-rule-in-plan slide |
| 629 | `558ef64` | 28/11/2026 23:52 | Hồ Thùy Hương | [slides] recheck the password alert in ZAP Desktop on the fix slide |
| 630 | `684f0ef` | 28/11/2026 23:52 | Hồ Thùy Hương | [slides] update the official deck size in the slides README |
| 631 | `fa9640a` | 28/11/2026 23:52 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 632 | `d63146a` | 28/11/2026 23:57 | Hồ Thùy Hương | [slides] list passive and active rules under the rule definition |
| 633 | `d3d21a8` | 28/11/2026 23:57 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 634 | `5078a5a` | 29/11/2026 00:03 | Hồ Thùy Hương | [slides] drop the bullets before the two rule types |
| 635 | `27a5c8a` | 29/11/2026 00:03 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 636 | `bb835b9` | 29/11/2026 00:06 | Hồ Thùy Hương | [slides] keep the bullets for the two rule types but take them out of the left bar |
| 637 | `8ad2fd9` | 29/11/2026 00:06 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 638 | `c356c20` | 29/11/2026 01:53 | Hồ Thùy Hương | [slides] reword the specification sign on the access-control signs slide |
| 639 | `559f6e6` | 29/11/2026 01:53 | Hồ Thùy Hương | [slides] add "cũng" to the UI sign on the access-control signs slide |
| 640 | `5005827` | 29/11/2026 01:53 | Hồ Thùy Hương | [slides] keep one concrete request/response example on the signs slide |
| 641 | `3b3f5a7` | 29/11/2026 01:53 | Hồ Thùy Hương | [slides] replace the closing lines of the signs slide with the general way to find access-control bugs |
| 642 | `f1dbb5f` | 29/11/2026 01:56 | Hồ Thùy Hương | [slides] put the ZAP results slide on the main path |
| 643 | `9d7be7c` | 29/11/2026 01:57 | Hồ Thùy Hương | [slides] point the presentation script at the official deck |
| 644 | `7e789de` | 29/11/2026 01:58 | Hồ Thùy Hương | [slides] renumber the slides of the opening, Semgrep, AI, summary, activity and Q&A parts of the script |
| 645 | `efcd3cb` | 29/11/2026 01:58 | Hồ Thùy Hương | [slides] rewrite the ZAP part of the presentation script for the official deck |
| 646 | `a69b30b` | 29/11/2026 01:59 | Hồ Thùy Hương | [slides] list the open questions the official deck raises for the script |
| 647 | `216e181` | 29/11/2026 02:03 | Hồ Thùy Hương | [slides] say the missing check is the dangerous spot on the code-signs slide |
| 648 | `52fc525` | 29/11/2026 02:20 | Nguyễn Thị Ánh Ngọc | [slides] rename the 91-slide deck to Seminar_Slides_vi as the presentation deck |
| 649 | `399725f` | 29/11/2026 02:20 | Hồ Thùy Hương | [slides] drop the version caption on the ZAP install slide |
| 650 | `505cfb7` | 29/11/2026 02:20 | Nguyễn Thị Ánh Ngọc | [slides] apply the lab instructor's feedback on terms, definitions and screenshots |
| 651 | `df6201b` | 29/11/2026 02:20 | Nguyễn Thị Ánh Ngọc | [slides] rewrite the Insecure Design section around the four AI skills |
| 652 | `7772d24` | 29/11/2026 02:20 | Nguyễn Thị Ánh Ngọc | [archive] move the 84-slide deck to archive/slides/deck84 |
| 653 | `bedf554` | 29/11/2026 02:25 | Hồ Thùy Hương | [slides] reword the lead of the route-selection slide |
| 654 | `3979bb8` | 29/11/2026 02:27 | Nguyễn Thị Ánh Ngọc | [slides] update the talk script for the 91-slide deck and a 30-minute slot |
| 655 | `839e80e` | 29/11/2026 02:30 | Hồ Thùy Hương | [slides] reword the takeaway of the baseline-limits slide |
| 656 | `dd775ba` | 29/11/2026 02:40 | Hồ Thùy Hương | [slides] say what ZAP does when a checkpoint fails |
| 657 | `60d155c` | 29/11/2026 02:42 | Hồ Thùy Hương | [slides] name the ZAP feature that runs the checkpoints |
| 658 | `e2b53bc` | 29/11/2026 02:42 | Hồ Thùy Hương | [slides] retitle the plan-run slide "Checkpoints: Chạy plan trên ZAP" |
| 659 | `83edad2` | 29/11/2026 02:53 | Hồ Thùy Hương | [slides] drop the paper-slide pointer on the ZAP criteria slide |
| 660 | `5bb656d` | 29/11/2026 02:54 | Hồ Thùy Hương | [slides] gloss the access-control abbreviations after the types slide |
| 661 | `6446174` | 29/11/2026 02:54 | Hồ Thùy Hương | [slides] put the active-rule example on its own line |
| 662 | `de1d029` | 29/11/2026 02:54 | Hồ Thùy Hương | [slides] mark the checkpoint example on the custom-rule slide |
| 663 | `e6df793` | 29/11/2026 02:54 | Hồ Thùy Hương | [slides] say built-in ZAP rules only find generic issues |
| 664 | `f44a434` | 29/11/2026 02:55 | Hồ Thùy Hương | [slides] widen the bug column of the ZAP results table |
| 665 | `ddcca78` | 29/11/2026 02:58 | Hồ Thùy Hương | [slides] rewrite the built-in-rule example on the custom-rule slide |
| 666 | `c198e18` | 29/11/2026 02:58 | Hồ Thùy Hương | [slides] set the conclusion of the custom-rule slide apart |
| 667 | `c5166c0` | 29/11/2026 02:58 | Hồ Thùy Hương | [slides] put the passive-rule example on its own line |
| 668 | `1d2999d` | 29/11/2026 02:58 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 669 | `abec2ed` | 29/11/2026 03:04 | Hồ Thùy Hương | [slides] define a ZAP rule as code that expresses a rule |
| 670 | `3ca5f73` | 29/11/2026 03:04 | Hồ Thùy Hương | [slides] say what built-in and custom ZAP rules are made of |
| 671 | `0b4a9ac` | 29/11/2026 03:06 | Hồ Thùy Hương | [slides] move the ZAP-feature table to the end of the custom-rule slide |
| 672 | `be472cb` | 29/11/2026 03:07 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 673 | `122030c` | 29/11/2026 03:20 | Hồ Thùy Hương | [slides] merge the why and when of custom ZAP rules into one slide |
| 674 | `d2460db` | 29/11/2026 03:20 | Hồ Thùy Hương | [slides] delete the old when-to-set-up-rule slide |
| 675 | `f54dc2c` | 29/11/2026 03:22 | Hồ Thùy Hương | [slides] renumber the script after slides 56 and 57 were merged |
| 676 | `8f97ade` | 29/11/2026 03:22 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 677 | `131fbe2` | 29/11/2026 03:22 | Hồ Thùy Hương | [slides] update the official deck's slide counts in the slides README |
| 678 | `a64388e` | 29/11/2026 03:23 | Hồ Thùy Hương | [slides] shrink the takeaway line on the custom-rule slide |
| 679 | `9be59fd` | 29/11/2026 03:27 | Hồ Thùy Hương | [slides] say rules follow the bug, not the ZAP feature, on the custom-rule slide |
| 680 | `981f43f` | 29/11/2026 03:27 | Hồ Thùy Hương | [slides] spell out the content-error example on the custom-rule slide |
| 681 | `3ea4d30` | 29/11/2026 03:27 | Hồ Thùy Hương | [slides] spell out the app-specific-rule example on the custom-rule slide |
| 682 | `bb3c8db` | 29/11/2026 03:28 | Hồ Thùy Hương | [slides] tighten the custom-rule slide so it fits |
| 683 | `c8a3479` | 29/11/2026 03:29 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 684 | `70044f6` | 29/11/2026 03:32 | Hồ Thùy Hương | [slides] move the built-in rule sources right after the rule definition |
| 685 | `20a9710` | 29/11/2026 03:32 | Hồ Thùy Hương | [slides] restore the passive and active scan rows of the rule table |
| 686 | `1364da3` | 29/11/2026 03:34 | Hồ Thùy Hương | [slides] drop the vertical bar on the built-in rule sources slide |
| 687 | `56fb2df` | 29/11/2026 03:35 | Hồ Thùy Hương | [slides] rewrite the 2 reasons for a custom rule as conditions |
| 688 | `d106057` | 29/11/2026 03:36 | Hồ Thùy Hương | [slides] retitle the box on the built-in rule sources slide |
| 689 | `120c705` | 29/11/2026 03:36 | Hồ Thùy Hương | [slides] start each item on the built-in rule sources slide with its purpose |
| 690 | `574f1a0` | 29/11/2026 03:37 | Hồ Thùy Hương | [slides] colour the item labels on the built-in rule sources slide |
| 691 | `d3a77fa` | 29/11/2026 03:37 | Hồ Thùy Hương | [slides] put each item detail under its label on the built-in rule sources slide |
| 692 | `b4ac3c7` | 29/11/2026 03:41 | Hồ Thùy Hương | [slides] explain what "tự chạy" means in the rule table |
| 693 | `f25f04e` | 29/11/2026 03:43 | Hồ Thùy Hương | [slides] say where to click for each way to use built-in rules |
| 694 | `cc72e57` | 29/11/2026 03:47 | Hồ Thùy Hương | [slides] rename the second column of the ZAP limits table |
| 695 | `8b1189c` | 29/11/2026 03:47 | Hồ Thùy Hương | [slides] spell out the 5 rows of the ZAP limits table |
| 696 | `0e2327b` | 29/11/2026 03:48 | Hồ Thùy Hương | [slides] fit the ZAP limits table after the longer rows |
| 697 | `1007845` | 29/11/2026 03:51 | Hồ Thùy Hương | [slides] cite a source and add an EShop example for each ZAP best practice |
| 698 | `9a98332` | 29/11/2026 03:53 | Hồ Thùy Hương | [slides] lead the ZAP results slide with a numbered screenshot |
| 699 | `5984861` | 29/11/2026 03:53 | Hồ Thùy Hương | [slides] fit the numbered ZAP results slide |
| 700 | `a5f184c` | 29/11/2026 03:57 | Hồ Thùy Hương | [slides] drop the Job lines and enlarge the ZAP results image |
| 701 | `bd22ee7` | 29/11/2026 04:02 | Hồ Thùy Hương | [slides] re-export the official deck to PDF |
| 702 | `e639438` | 29/11/2026 04:02 | Hồ Thùy Hương | [slides] re-export the official deck to PDF and PPTX |
| 703 | `507c3f3` | 29/11/2026 14:24 | Hồ Thùy Hương | [demo] add ZAP Desktop screenshots taken from the demo clips |
| 704 | `0389d70` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | feat(slides): rework theory and closing slides |
| 705 | `e435a9a` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | feat(slides): restructure the injection chapter around a shared outline |
| 706 | `a11f259` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | feat(slides): restructure the access control chapter around a shared outline |
| 707 | `5854bd1` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | feat(slides): restructure the insecure design chapter around four skills |
| 708 | `c726c8f` | 29/11/2026 15:40 | Nguyễn Thị Ánh Ngọc | chore(slides): re-export pdf and pptx, update slide count |
| 709 | `db156c1` | 29/11/2026 16:32 | Nguyễn Thị Ánh Ngọc | fix(slides): keep inline tags in the text line when exporting pptx |
| 710 | `56d4e33` | 01/12/2026 18:04 | Hồ Thùy Hương | [slides] reword the BOLA and BOPLA definitions on slide 38 |
| 711 | `bb50803` | 01/12/2026 18:12 | Hồ Thùy Hương | [slides] clarify the BOPLA definition and example on slide 38 |
| 712 | `662f236` | 01/12/2026 18:15 | Hồ Thùy Hương | [slides] replace "mã đối tượng" with the data id wording on slides 40 and 45 |
| 713 | `15b50c3` | 01/12/2026 22:47 | Nguyễn Thị Ánh Ngọc | feat(slides): rework the main slide path to 38 slides |
| 714 | `9ccdf1c` | 04/12/2026 21:45 | Hồ Thùy Hương | [demo] stop tracking the ZAP Desktop screenshots and keep them local |
| 715 | `f5967cb` | 04/12/2026 21:45 | Hồ Thùy Hương | [admin] add Hương week-11 note |
| 716 | `b77585b` | 04/12/2026 21:45 | Hồ Thùy Hương | [admin] add Hương week-11 prompt log |
| 717 | `aa02514` | 04/12/2026 21:45 | Hồ Thùy Hương | [admin] point Hương week-11 note at the renamed presentation deck |
| 718 | `c52ab8b` | 29/11/2026 15:19 | Trần Thanh An | [semgrep] add rules for ignored callback errors and the import without a transaction |
| 719 | `709786e` | 29/11/2026 15:19 | Trần Thanh An | [semgrep] add test cases for the two new A10 rules |
| 720 | `8bdd416` | 29/11/2026 15:19 | Trần Thanh An | [admin] add An week-11 prompt log |
| 721 | `adb4fab` | 04/12/2026 21:56 | Trần Thanh An | [semgrep] list the five custom rules in the scripts README |
| 722 | `e41f3ee` | 04/12/2026 21:56 | Trần Thanh An | [admin] update An week-11 prompt log |
| 723 | `3991a88` | 04/12/2026 21:56 | Trần Thanh An | [admin] add An week-11 note and Semgrep run output |
| 724 | `15a3cc3` | 04/12/2026 22:03 | Trần Thanh An | [admin] update An week-11 note |
| 725 | `754d3dd` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] set up week-11 workspace |
| 726 | `2b684a9` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-11 note and prompt log |
| 727 | `54e690a` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] add Ngoc week-11 evidence |
| 728 | `a973d2b` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] add the week-11 report and AI usage declaration |
| 729 | `bf7d1ba` | 04/12/2026 22:23 | Nguyễn Thị Ánh Ngọc | [admin] export the week-11 files to PDF |
