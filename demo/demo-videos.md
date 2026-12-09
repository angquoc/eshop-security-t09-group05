# Video demo: T09 Security Testing (SAST / DAST) trên EShop

Group05, CS423/CSC13003 Kiểm thử phần mềm (AI-First 2026). Các video demo là quay màn hình thật trên EShop. Video nào cũng có phụ đề tiếng Việt.

Playlist: [Group05 - T09 Security Testing Videos](https://www.youtube.com/playlist?list=PLHFjf_dr87Y0). Link này cũng có trên slide "Video demo" của deck (`slides/Seminar_Slides_vi.pdf`, phần tổng kết).

## Các video trong playlist

| # | Video | Link | Thời lượng | Nội dung |
| --- | --- | --- | --- | --- |
| 1 | 1. Theory | https://www.youtube.com/watch?v=Y1pUqPtZzqg | 13:06 | Lý thuyết nền cho cả seminar |
| 2 | 2. Semgrep demo | https://www.youtube.com/watch?v=S2gA2AAA2fQ | 10:21 | Semgrep (SAST): Cài đặt, ruleset OWASP, rule tự viết, PoC, test rule |
| 3 | 3. ZAP demo | https://www.youtube.com/watch?v=ixtrHyz2JUU | 5:00 | OWASP ZAP (DAST), bản ngắn (đăng 24/11): Đi qua đủ các mức demo |
| 4 | Group05 T09 ZAP Demo v3 | https://www.youtube.com/watch?v=frXp-1qrjHo | 20:02 | OWASP ZAP, bản đầy đủ (đăng 01/12): Làm từng bước trên ZAP Desktop, từ cài đặt tới chạy lại sau bản sửa |
| 5 | 4. AI-assisted demo | https://www.youtube.com/watch?v=h2UT7ViOnJY | 7:57 | AI (Claude): Chuẩn bị input, Prompt A, Prompt D, data-driven, giới hạn của AI |
| 6 | 5. Agent Skills | https://www.youtube.com/watch?v=6_m2p8m0S2A | 5:47 | Bốn skill của nhóm chạy trên EShop |

## Mốc thời gian

Chép từ phần mô tả của từng video trên YouTube. Video lý thuyết không có mốc thời gian trong phần mô tả.

2. Semgrep demo:
- 0:12 Semgrep 1.180.0
- 2:03 Ran 75 rules on 50 files: 3 findings
- 3:11 Khóa JWT viết cứng (server.js:9)
- 5:28 Custom rule bắt SQLi server.js:144
- 6:15 20 findings (1 SQLi + 4 XSS + 15 lộ lỗi)
- 7:07 PoC lộ mật khẩu admin
- 7:28 5/5 checkpoints passed
- 8:15 semgrep --test 2/2, 8:46 1/1
- 9:38 --error → exit 1
- 10:04 CSRF là false positive, 10:14 timing attack là false positive

3. ZAP demo (bản ngắn):
- 0:00 Setup: Install ZAP with Docker and ZAP Desktop
- 0:30 Simple demo: Baseline scan and reading the report
- 0:57 Limitations: Access control bugs the baseline scan misses
- 1:23 Complex demo: Access-control plan with checkpoints
- 2:10 Data-driven: Order checks from a CSV file, Fuzzer on order ids
- 3:47 Complex demo: Custom rule, fix the code and rerun the plan

Group05 T09 ZAP Demo v3 (bản đầy đủ):
- 0:00 Install ZAP (Docker and ZAP Desktop)
- 1:08 Baseline scan and the HTML report
- 3:42 Baseline limitation: manual check with curl
- 4:05 Test data: clean database and 3 orders
- 6:30 Record & Playback: replay the admin request with a user token
- 8:19 Checkpoints: ZAP compares each status code with the expected one
- 11:07 Data-driven with the Fuzzer: order ids 1 to 10
- 13:20 Custom rule: flag responses that expose the password
- 16:35 After the fix: rerun the same plan
- 17:43 After the fix: rerun the Fuzzer and the Requester

4. AI-assisted demo:
- 0:00 Setup: Prepare the input for AI
- 1:38 Simple demo: Prompt A on 13 Semgrep findings
- 2:51 Complex demo: Prompt D finds coupon logic bugs, verified with real requests
- 5:28 Data-driven: Record & Playback, Data-driven, Checkpoints
- 6:50 Limitations: Cases AI cannot handle

5. Agent Skills:
- 0:00 Install the skill
- 0:17 What's inside the skill file: Read-only permissions, workflow steps, and rules
- 0:49 Skill 1: Classify 13 Semgrep warnings
- 1:18 Results: 11 REAL, 2 FALSE POSITIVES, 3 root causes
- 1:51 Skill 2: Verify against requirement FR-09
- 2:10 Findings: C3, C4, percentage calculation, checkout, and C5
- 3:01 Skill 3: Generate test cases
- 3:43 Execute test cases: 1 PASSED, 5 FAILED
- 4:24 Skill 4: Propose fixes
- 5:06 Apply fixes to a copy of the codebase
- 5:27 Re-run the exact same test cases
- 5:35 Results: 6 PASSED, 0 FAILED

## Các video demo cho thấy gì

Tóm tắt lấy từ slide "Video demo". Mỗi công cụ được demo theo cùng các mức: Cài đặt, demo đơn giản, demo phức tạp, trường hợp công cụ không xử lý được và kiểm thử data-driven.

| Phần | Semgrep (SAST) | OWASP ZAP (DAST) | AI (Claude) |
| --- | --- | --- | --- |
| Cài đặt | Tải Docker image, kiểm tra phiên bản | Docker image 2.17.0, ZAP Desktop | 13 ruleset gộp thành 13 cảnh báo |
| Demo đơn giản | Ruleset OWASP: 3 finding, cùng một khóa | Quét baseline: 6 cảnh báo, 0 lỗi phân quyền | Prompt A: 11/11 nhãn khớp với nhãn tham chiếu |
| Demo phức tạp | Ba rule tự viết: 20 finding, xác nhận bằng PoC | Checkpoint, rule tự viết, sửa code rồi chạy lại | Prompt D: 4 lỗi mã giảm giá; 3 lỗi kiểm bằng request thật (#39 đến #41), 1 lỗi kiểm bằng đọc code (#42) |
| Công cụ không xử lý được | Ruleset OWASP không thấy SQL injection (2:03); CSRF và timing attack là false positive (10:04, 10:14) | Baseline không thấy lỗi phân quyền (bản ngắn 0:57, bản đầy đủ 3:42) | Các trường hợp AI không xử lý được (6:50) |
| Skill | | | 4 skill: Phân loại cảnh báo, đối chiếu yêu cầu với code, viết test case, đề xuất cách sửa; sửa xong chạy lại test case đạt 6/6 |
| Data-driven | `semgrep --test`, `--error` | File CSV 10 dòng: 4 chỗ lệch giảm còn 0; Fuzzer | Một prompt, nhiều input |

Số liệu Semgrep là kết quả lúc quay (ba rule tự viết, 20 finding). File rule hiện có năm rule và tìm được 39 finding trên EShop (`scripts/semgrep_eshop_rules.yaml`, `admin/weekly/W11/23120017/semgrep_5_rules_scan.txt`).

Video Skill ghi "11 REAL" vì skill gắn nhãn REAL cho cả 2 cảnh báo mơ hồ. Nhãn tham chiếu của nhóm là 9 REAL, 2 FALSE POSITIVE, 2 mơ hồ, và 2 cảnh báo mơ hồ không tính điểm khi so (`scripts/ai_triage/reference_labels.md`).

## Video lý thuyết

Video lý thuyết (9 chương, phụ đề tiếng Việt) nói phần nền cho cả seminar, không lặp lại các demo, và kết thúc bằng cách dựa vào dấu vết lỗi để lại mà chọn công cụ.
