# Khai báo sử dụng AI: Group05, T09 Security Testing (SAST / DAST)

- Môn học: CS423 / CSC13003 Kiểm thử phần mềm (AI-First 2026)
- Thành viên: Trần Thanh An (23120017), Hồ Thùy Hương (23120046), Nguyễn Thị Ánh Ngọc (23120061)
- Thời gian: Từ W03 (proposal, seminar Lần 1) đến W11 (trình bày trên lớp ngày 02/12/2026), tức 01/10/2026 đến 04/12/2026. Tuần W12 chỉ có bộ S8 và đóng gói bản cuối, không có việc seminar mới, nên bảng mục 2 không có dòng W12. Ngọc dùng Claude Code để soạn bộ S8 của mình và đóng gói bản cuối.
- Mức dùng AI: Mức 5 (bài làm tích hợp AI), theo quy định chung cho mọi seminar.
- Nguồn: Khai báo AI từng tuần (`admin/weekly/W*/AI_Usage_Declaration.md`), ghi chú tuần và prompt log đầy đủ của từng người (mục 5), phần khai báo AI của proposal (`docs/Group05_Tool_Survey_Proposal.md` mục 6) và Phụ lục A của `report/User_Guide.md`.

Cả ba thành viên đều dùng AI. AI soạn nháp, chạy lệnh và giải thích. Thành viên tự chọn phạm vi, công cụ, cấu trúc slide và nhãn, và kiểm từng nhận định bằng code, lần chạy thật hoặc nguồn gốc trước khi giữ lại. Nhóm chịu trách nhiệm về độ chính xác của mọi nội dung có AI hỗ trợ.

## 1. Công cụ AI đã dùng

| Công cụ | Nhà cung cấp | Ai dùng | Mục đích |
| --- | --- | --- | --- |
| Claude Code, `claude-opus-5-5` (clip n04: Claude Opus 4.8) | Anthropic | Cả ba thành viên | Trợ lý chính: Soạn nháp, chạy công cụ, phân loại cảnh báo, nháp PoC và bản sửa, slide, phụ đề video |
| Bốn skill của nhóm trong Claude Code (`scripts/skills/`) | Group05, chạy trên Claude Code | Ngọc | Phân loại cảnh báo, đối chiếu yêu cầu với code, test case PoC, nháp bản sửa; demo trực tiếp ngày 02/12/2026 |
| Skill `vulnerability-triage-brocards` 0.1.3 (trong Claude Code) | Trail of Bits, CC-BY-SA-4.0 | Ngọc | Một lượt phân loại, so với prompt thường |
| ChatGPT (6 trên gói Plus, model không ghi tên trên gói Free) | OpenAI | Ngọc | Cùng prompt phân loại, chỉ để so sánh |
| Gemini (3.1 Pro trên gói Plus, 4 Argon trên gói Pro) | Google | Ngọc | Cùng prompt phân loại, chỉ để so sánh |
| Edge TTS, giọng `en-US-AndrewNeural` | Microsoft | Hương | Thuyết minh tiếng Anh cho video demo Lần 2 (W05) |
| VieNeu-TTS (giọng "Hải Đăng") và faster-whisper, chạy trên máy | Model chạy cục bộ | Hương | Thuyết minh tiếng Việt cho video lý thuyết, và nghe lại để bắt chữ đọc sai (W10) |

## 2. Dùng AI theo tuần và theo người

| Tuần | Thành viên | AI đã làm gì | Thành viên kiểm thế nào |
| --- | --- | --- | --- |
| W03 (proposal) | Cả nhóm (Ngọc soạn) | Soạn nháp bảng so sánh công cụ và proposal; từ mã nguồn EShop gợi ý các vùng có thể có lỗ hổng | Kiểm thông tin công cụ trên semgrep.dev (Assistant đổi tên thành Multimodal, giới hạn gói miễn phí, chạy offline); so mô tả lỗ hổng với mã nguồn EShop; các nhận định về PoC để lại kiểm sau |
| W04 | Trần Thanh An | Tóm tắt phạm vi của An; so các cách chạy Semgrep trên Windows (chọn Docker); chạy `p/owasp-top-ten` và xuất text/JSON; đối chiếu finding với phạm vi; chạy grep kiểm tay | Chạy lại `semgrep --version` (1.180.0) và đọc output; bắt AI mở từng file:line (tìm ra một số dòng sai ở #26); sửa một lệnh grep khớp nhầm chữ `error` (10/14 kết quả); ghi phần "vì sao Semgrep bỏ sót" là giả thuyết |
| W04 | Hồ Thùy Hương | Cài git và tạo nhánh; tách phần của Hương (mục 01 đến 04, 13, 14) từ proposal; chạy EShop trên máy (Vite cần Node ≥ 20); chạy ZAP baseline (Docker, 2.17.0) và phân loại cảnh báo | Mở `server.js` để xác nhận mục 1 đến 5 theo file:line; kiểm lại cảnh báo ZAP bằng `curl -I`; nhận ra false positive từ URL của cảnh báo (token Vite HMR, `node_modules`); tự quyết phạm vi của mình |
| W04 | Nguyễn Thị Ánh Ngọc | Đọc đề và code EShop; gộp OWASP Top 10 (2021, 2025) và API Top 10 (2023) thành 16 nhóm; đối chiếu với EShop và `npm audit`; gộp danh sách lỗ hổng của các thành viên; dựng repo (README, CONTRIBUTING, phân công, roadmap) và khung tài liệu seminar | Kiểm thông tin công cụ trên semgrep.dev; đọc mã nguồn EShop để xác nhận từng lỗ hổng (file:line); chạy `npm audit`; tự chọn công cụ và cách chia việc |
| W05 | Trần Thanh An | Chạy EShop trên máy; viết và chạy PoC data-driven (SQLi + stored XSS) có checkpoint; viết 3 rule Semgrep và ca `semgrep --test`; viết mục 4.5.1, 4.5.3 của User_Guide và slide 6, 9, 11; tìm CVE và bài báo; dùng hai subagent để review PoC | Chạy lại PoC (5/5 PASS) và rule (20 finding, 0 lỗi parse); tự kiểm bản sửa thật (payload trả 0 dòng, từ khóa bình thường trả 1); sau review sửa #25 thành self-XSS (ca khác tài khoản là #26); kiểm CVE trên NVD/cve.org và nơi đăng bài (ISSTA 2023, ICSE 2023) |
| W05 | Hồ Thùy Hương | Viết job BOLA data-driven cho ZAP; chạy lại plan A01 trước và sau bản sửa; cập nhật User_Guide mục 4.1, 4.3, 4.5.2 và slide A01; viết kịch bản quay của nhóm; dựng và xuất video demo (animation Remotion, clip thật, thuyết minh TTS); sửa lỗi nhánh git | Chạy `run_a01.sh` trên EShop thật (trước bản sửa: 10 dòng, 4 chỗ lệch; sau: 0, đơn của chính chủ vẫn 200); tự quay 8 clip ZAP và xác nhận từng kết quả trên màn hình; duyệt toàn bộ lời thuyết minh; cắt video còn 7:23 cho đúng quy định 5 đến 8 phút |
| W05 | Nguyễn Thị Ánh Ngọc | Quét Semgrep mở rộng (13 ruleset, 13 finding không trùng); mẫu prompt (Prompt A đến D); chạy Prompt A trong subagent không được đọc file; nhãn tham chiếu dựa trên NIST SP 500-297 và chấm điểm sáu cấu hình AI; Prompt D cho yêu cầu mã giảm giá; bài audit A06/A09/SSRF (EN + VI); các mục User_Guide của Ngọc và ghép mọi mục; phiếu activity và đáp án; slide (EN + VI) và bản PPTX; 5 clip demo AI; review mọi pull request trước khi merge | Duyệt cả 13 nhãn tham chiếu và đổi định nghĩa "real"; cho đo một nhận định về thời gian thay vì giả định (`timing_signal_bench.js`); mở từng file:line trong EShop; kiểm CVE qua API của NVD, nơi đăng bài và hạng CORE trên trang nhà xuất bản và cổng ICORE, cặp OWASP/CWE trên top10.owasp.org; chạy PoC A06 bằng request thật (#38 đến #41, có ảnh chụp); ghi clip n04 là "không cô lập" vì model đã đọc repo; duyệt slide và lời thuyết minh video |
| W06 | Trần Thanh An | Tóm tắt kế hoạch mới và việc của An; tìm ba lỗi của bản Lần 2 (DOI của P5, CWE của CVE-2024-4439, hướng dẫn chạy test) và cách sửa; tìm bài báo A10 có code (gợi ý ESSS) | Kiểm từng lỗi với nguồn (DOI, CWE trên NVD, lệnh test); chạy lại `semgrep --test` (2/2 và 1/1); việc chọn bài báo để buổi họp nhóm 3/11 quyết |
| W06 | Hồ Thùy Hương | Chỉ soạn nháp ghi chú tuần; các lần review PR trong tuần làm không dùng AI | Đọc ghi chú trước khi commit; so danh sách PR với các review trên GitHub |
| W06 | Nguyễn Thị Ánh Ngọc | Rà bộ nộp Lần 2 theo các yêu cầu bổ sung; một subagent kiểm code của 9 bài báo được trích; gộp các yêu cầu môn học vào một file và soạn kế hoạch W06 đến W12; thêm bước quét 13 ruleset vào User_Guide; kiểm PR trước khi merge | Tự kiểm hai nhận định chính của subagent (DOI của P5 qua Crossref, YuraScanner cần API key trả phí); sửa 5 suy luận sai trong file yêu cầu; chạy lại lệnh quét với `default` và `jwt` (5 và 3 finding, giống W05) |
| W07 | Trần Thanh An | Không dùng AI: An chủ trì buổi họp nhóm 3/11, duyệt PR và đọc mọi tài liệu của nhóm | Không áp dụng |
| W07 | Hồ Thùy Hương | Liệt kê việc của Hương từ kế hoạch; tìm nguồn của yêu cầu chạy lại bài báo; kiểm việc dùng ZAP mà không dùng Burp có đúng đề không; so ba bài báo A01 qua README | AI ghi file và dòng cho từng kết luận; Hương kiểm lại với đề, proposal và kế hoạch; các mục trong kế hoạch do Hương quyết |
| W07 | Nguyễn Thị Ánh Ngọc | Soạn nháp khung deck và dàn ý trình bày; xếp lại lịch W08 đến W12; soạn nháp 30 slide của Ngọc (EN + VI); chạy bốn lượt review AI cô lập (Prompt D cho FR-08, FR-10, FR-19; một prompt mới về logging A09) | Chạy lại lệnh grep A09 và SSRF; kiểm từng kết luận của AI với code và danh sách lỗi của nhóm (không có kết luận sai); không tính FR-10 là phát hiện của AI vì có comment trong code nói rõ quy tắc; sửa bốn câu AI viết mà không có nguồn |
| W08 | Trần Thanh An | Đọc bài báo và code Graph.js, ESSS; so slide và lời thuyết minh phần Semgrep với User_Guide và script; chạy lại mọi lệnh Semgrep sẽ quay | Lấy mọi con số từ lần chạy thật ngày 13/11; clone repo để xác nhận thư mục artifact của Graph.js bị thiếu; grep `server.js` để xác nhận EShop không có sink thuộc các loại Graph.js xét |
| W08 | Hồ Thùy Hương | Soạn nháp kịch bản video cuối từ các chương slide, dịch phần của từng thành viên sang tiếng Việt, thêm các video "vì sao chọn công cụ này" và ghi chú demo trực tiếp; soạn nháp nhận xét slide của Hương | AI ghi nguồn cho mọi con số trong lời thuyết minh; Hương chọn cấu trúc kịch bản; các con số cần đo lại khi quay được liệt kê trong kịch bản |
| W08 | Nguyễn Thị Ánh Ngọc | Dựng chương Semgrep, ZAP và audit từ tài liệu của An và Hương; dựng lại deck thành một nguồn EN + VI (46 slide) với ảnh chụp thật; viết hướng dẫn dựng lại | Duyệt từng vòng trên PowerPoint và chỉnh hướng AI (dùng ảnh chụp thật thay vì vẽ lại chữ, mỗi công cụ ba cách đánh lừa người dùng, mỗi cách có nguồn); chạy lại lệnh grep trên EShop; kiểm không slide nào bị tràn |
| W09 | Trần Thanh An | So năm mục User_Guide của An với deck cuối và liệt kê chỗ khác nhau; sửa các dòng An duyệt (7 trên 8) | Mọi con số và lệnh lấy từ các lần chạy thật đã lưu; An mở `server.js` để kiểm số dòng và tìm ra một dòng sai |
| W09 | Hồ Thùy Hương | So bốn mục User_Guide của Hương với deck cuối; đề xuất và sửa bốn chỗ | Đếm lại dòng route bằng grep trên `server.js`; lấy cú pháp lệnh từ `run_a01.sh` và ngày quét từ bản phân loại W04 |
| W09 | Nguyễn Thị Ánh Ngọc | Xếp lại lịch W09 đến W12 sau tuần lớp nghỉ; dựng bản web của activity (trang, script chấm điểm, server thử); review PR #29 và #30 | Trả thiết kế activity về bốn lần; đổi bước "cùng lỗi gốc" sau khi hỏi bước đó để làm gì; dữ liệu khớp đáp án 12/12 thẻ; chạy lại lệnh grep và dòng route của các PR |
| W10 | Trần Thanh An | So 14 clip Semgrep với kịch bản video; soạn nháp kịch bản quay lại kèm cài đặt OBS; thêm phụ đề tiếng Việt, cắt đoạn chờ quét và ghép 5 video; kiểm slide của An trên cả hai deck | Tự quay lại các clip; mỗi phụ đề chỉ nêu con số có trên màn hình, kiểm từng khung hình; giữ số PoC thật (2 dòng) thay vì sửa cho khớp slide; bấm giờ các lệnh chạy trực tiếp trên máy mình; tìm ra một chỗ trỏ sai slide |
| W10 | Hồ Thùy Hương | Dựng lại deck HTML tiếng Việt (84 slide); thêm phụ đề từng bước cho clip ZAP và ghép video ZAP; viết, vẽ và dựng video lý thuyết; quét trang admin bằng ZAP; soạn nháp lời nói phần ZAP | So từng bản PDF xuất ra với bản trước; duyệt video lý thuyết dưới dạng storyboard HTML trước và kiểm giọng đọc bằng faster-whisper; số liệu quét lấy từ lần chạy thật; bỏ hai rule passive AI đề xuất |
| W10 | Nguyễn Thị Ánh Ngọc | Viết kịch bản thuyết trình đầy đủ; dựng clip AI có phụ đề; soạn nháp quiz Kahoot; đóng gói bốn prompt thành skill và chạy thử; dựng deck dự phòng; soạn nháp email đặt lịch với GVTH | Bỏ các câu quiz lộ sẵn đáp án và dùng ảnh chụp thật; dựng lại video skill khi chỉ 12% là cảnh quay thật; chạy test case của skill trên bản sao EShop (5 ca fail trước bản sửa, 6/6 đạt sau); sửa một khoảng dòng AI ghi sai (PR #36) |
| W11 | Trần Thanh An | Lên kế hoạch và sửa chương Injection theo góp ý của GVTH; dựng ảnh code từ file thật; viết hai rule Semgrep A10 mới kèm test; soạn nháp ghi chú thuyết trình | Kiểm CVE-2023-34362 và CVE-2024-4439 trên bản ghi CVE, ví dụ Reflected XSS trên PortSwigger; đếm lại mọi con số trên code; chạy rule mới bằng Semgrep 1.180.0 (test 4/4 và 1/1, 39 finding); bắt được hai giải thích sai của AI ("2/2" là đếm rule; "Blocking" không phải mức độ nghiêm trọng) |
| W11 | Hồ Thùy Hương | Rà phần ZAP của deck theo góp ý của GVTH và sửa các slide Hương chọn; viết lại slide 38 (BOLA, BOPLA); soạn nháp lời nói và mốc thời gian YouTube; dựng video ZAP v3 | Chọn hoặc bỏ từng đề xuất trước khi sửa; bắt AI hoàn tác 6 commit đụng vào slide Semgrep của An; kiểm ví dụ BOPLA trong code EShop; tự quay video trên ZAP Desktop và duyệt từng bản dựng |
| W11 | Nguyễn Thị Ánh Ngọc | Đề xuất sửa slide sau buổi trình bày thử với GVTH; dựng lại ba chương lỗ hổng theo một khung 9 bước; rút đường trình bày chính còn 38 slide; soạn nháp bài đăng Moodle và Facebook; gỡ lỗi demo skill trực tiếp trước buổi học | Duyệt từng slide trên HTML trước khi commit và trả về nhiều lần; mọi ảnh là ảnh chụp thật; kiểm không slide nào bị tràn và đường `M` (38 slide) bằng headless Chrome; tự viết lại mục tiêu của bài đăng |

## 3. Giới hạn đã biết và các chỗ đã sửa

- So sánh AI: Mỗi cấu hình chạy một lượt trên 11 finding có chấm điểm. Kết quả chỉ mô tả các lượt chạy này, không phải bảng xếp hạng model (`scripts/ai_triage/comparison_6_runs.md`). Nhãn tham chiếu do Claude đề xuất, Ngọc duyệt từng dòng.
- Clip n04 (AI sửa lỗi SQLi): Model đã đọc repo nên lượt chạy không cô lập, không dùng trong phần so sánh.
- Lượt chạy FR-10: Có comment trong code nói rõ quy tắc đúng, nên kết quả không tính là phát hiện của AI.
- Video Lần 2, cảnh t32: Lời thuyết minh nói cả bốn lỗi mã giảm giá đều kiểm bằng request thật; thực tế chỉ #39 đến #41 kiểm bằng request, #42 kiểm bằng đọc code. Các video cuối và `demo/demo-videos.md` đã ghi đúng.
- Skill: Bốn skill được chỉnh trên FR-09, nên FR-09 không còn là phép thử khách quan cho chúng (`admin/weekly/W10/23120061/skill_test/Chay_thu_skill.md`).
- Lỗi của AI do thành viên phát hiện: Cặp OWASP 2025 với CWE sai trong phần lớn lượt phân loại; một finding bị khẳng định "an toàn" quá chắc chắn; biến `${USER_TOKEN}` chưa được thay trong plan ZAP đầu tiên; một lệnh grep khớp quá rộng; ca XSS #25 bị gắn nhãn sai; khoảng dòng sai cho lỗi race condition bị bỏ sót; câu quiz lộ sẵn đáp án; hai giải thích sai về output Semgrep; một lý do chưa kiểm trong mô tả PR. Mỗi lỗi được mô tả trong User_Guide (mục 4.4, 5, 6), ghi chú tuần hoặc báo cáo audit S8.

## 4. Bộ S8 của từng thành viên

AI Audit Report [AI-02], AI Disclosure Form [AI-03], Reflective Statement [AI-04] và Final Reflection của từng người nằm ở `7_AI_Usage_Declaration/S8/<MSSV>/` trong gói nộp (trong repo: `admin/seminar/Final/S8/<MSSV>/`). Các file này viết bằng tiếng Anh theo template của môn.

## 5. Prompt log (nguyên văn mọi prompt)

Trong gói nộp, log nằm ở `7_AI_Usage_Declaration/Prompt_Logs/Wnn/<MSSV>_prompt_log.md`. Trong repo (công khai từ khi seminar kết thúc: https://github.com/angquoc/eshop-security-t09-group05), mỗi log là `admin/weekly/Wnn/<MSSV>_prompt_log.md`.

| Thành viên | Các tuần có log |
| --- | --- |
| Trần Thanh An | W04, W05, W06, W08, W09, W10, W11 (W07 không dùng AI) |
| Hồ Thùy Hương | W04 đến W11 |
| Nguyễn Thị Ánh Ngọc | W04 đến W11 |

Output AI dùng làm bằng chứng được lưu nguyên văn trong `scripts/ai_triage/` và `admin/weekly/W10/23120061/skill_test/`.
