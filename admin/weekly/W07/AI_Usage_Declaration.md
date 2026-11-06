# AI Usage Declaration: Group05, tuần thực hành 07 (31/10 đến 06/11/2026)

- **Môn học:** Testing, CQ2023/3.
- **Chủ đề:** T09 Security Testing (DAST/SAST). SUT: EShop.
- **Phạm vi báo cáo:** Tuần thực hành 07 (thứ Bảy 31/10 đến thứ Sáu 06/11/2026).

> Khai báo chung cho cả nhóm, tách mục theo từng thành viên. Log đầy đủ: mỗi người một file `<MSSV>_prompt_log.md` đi kèm.

## 1. Tổng quan nhóm

| MSSV | Họ tên | Công cụ AI đã dùng | Cấp độ AI (1–5) | Log |
| --- | --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Không dùng AI trong tuần | Không dùng AI | Không có log (không dùng AI) |
| 23120046 | Hồ Thùy Hương | Claude Code (Anthropic, `claude-opus-5-5`) | Cấp 4: AI hỗ trợ sản xuất | `23120046_prompt_log.md` |
| 23120061 | Nguyễn Thị Ánh Ngọc | Claude Code (Anthropic, `claude-opus-5-5`), có subagent chạy 4 lượt AI cô lập | Cấp 4: AI hỗ trợ sản xuất | `23120061_prompt_log.md` |

## 2. Khai báo theo từng thành viên

### 2.1. Trần Thanh An (23120017)

> Ngọc ghi theo xác nhận của nhóm (06/11/2026), vì An bận nên chưa có ghi chú tuần lúc gộp. An sẽ bổ sung ghi chú tuần `23120017.md`; phần nào chưa kịp chuyển sang gói W08.

1. **Công cụ AI:** Không dùng AI trong tuần này.
2. **Giai đoạn có dùng AI:** Không có.
3. **Nhiệm vụ chính giao cho AI:** Không có. Việc trong tuần An tự làm: Chủ trì buổi họp nhóm 3/11, duyệt (approve) các PR của nhóm, đọc lại toàn bộ tài liệu md của nhóm (`Weekly_Report_W07.md` mục 2).
4. **Phần cụ thể AI đóng góp:** Không có.
5. **Cách rà soát / xác minh:** Không áp dụng.
6. **Trích dẫn (IEEE):** Không áp dụng.

### 2.2. Hồ Thùy Hương (23120046)

1. **Công cụ AI:** Claude Code (Anthropic, `claude-opus-5-5`).
2. **Giai đoạn có dùng AI:**
    - [ ] Brainstorm
    - [ ] Outline
    - [x] Viết nháp: Ghi chú tuần W07
    - [x] Phản hồi / review: Đối chiếu kế hoạch W07 với repo
    - [ ] Sửa chữa
    - [ ] Code
    - [x] Phân tích dữ liệu: So sánh 3 paper A01 theo README trên GitHub
    - [x] Khác: Tra nguồn của yêu cầu chạy lại paper và của việc chỉ dùng ZAP
3. **Nhiệm vụ chính giao cho AI:**
    - Đối chiếu bảng W07 của kế hoạch với repo để liệt kê việc của mình.
    - Tra nguồn yêu cầu chạy lại paper (`admin/Yeu_cau_mon_hoc.md` mục 2) và nguồn đề xuất RestTestGen.
    - Kiểm việc chỉ dùng ZAP, không dùng Burp, có trái yêu cầu của GV không.
    - Liệt kê tiêu chí chọn paper A01, so sánh BACScan, BolaRay, RestTestGen theo README (chưa chạy tool nào).
    - Soạn nháp ghi chú tuần.
4. **Phần cụ thể AI đóng góp:** Bản nháp `23120046.md`, bảng so sánh 3 paper. **AI không quyết định thay:** Các mục bổ sung cho kế hoạch (giữ cách ghi ZAP / Burp, bỏ timestamp video cũ, khai báo việc An và Ngọc đã duyệt lời đọc video) do Hương quyết định.
5. **Cách rà soát / xác minh:** AI dẫn file và dòng cho từng kết luận (đề T09, đề xuất S1, kế hoạch, `admin/Yeu_cau_mon_hoc.md`); Hương đối chiếu với các nguồn đó.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

### 2.3. Nguyễn Thị Ánh Ngọc (23120061)

1. **Công cụ AI:** Claude Code (Anthropic, `claude-opus-5-5`); 4 subagent Claude chạy cô lập (context sạch, không tool) cho các lượt AI triage; công cụ đọc trang web để tra README YuraScanner, trang NDSS và danh sách OWASP Top 10:2025.
2. **Giai đoạn có dùng AI:**
    - [x] Brainstorm
    - [x] Outline: Khung deck, khuôn chương 7 mục, dàn ý thuyết trình
    - [x] Viết nháp: Slide chương AI, audit A06/A09/SSRF, mở đầu (EN + VI), file điều phối
    - [x] Phản hồi / review
    - [x] Sửa chữa
    - [x] Code: Script dựng prompt điền sẵn, sửa bộ lọc của script xuất log
    - [x] Phân tích dữ liệu: Đối chiếu 4 lượt AI với bảng lỗi nhóm và code
    - [x] Khác: Lập lại lịch W08–W12, render thử slide
3. **Nhiệm vụ chính giao cho AI:**
    - Đọc plan, checklist, git log, log phiên làm việc để liệt kê việc còn lại của tuần.
    - Soạn khung deck bản cuối, khuôn chương cho từng tool, dàn ý kịch bản thuyết trình.
    - Lập lại lịch W08–W12 khi biết ngày trình bày đúng là 25/11.
    - Soạn 30 slide của mình (EN + VI) và render thử để kiểm không tràn trang.
    - Chạy 4 lượt AI cô lập: Prompt D với FR-08, FR-10, FR-19 và một prompt mới review log cho A09; đồng bộ kết quả vào bài audit, User_Guide, prompt template.
    - Gộp weekly W07.
4. **Phần cụ thể AI đóng góp:** Bản nháp `slides/Khung_deck.md`, `slides/Kich_ban_thuyet_trinh.md`, 6 file chương trong `slides/chapters/`, 4 file prompt và 4 file output trong `scripts/ai_triage/`, các đoạn bổ sung trong bài audit, User_Guide, template; các file gộp weekly. **AI không quyết định thay:** Ngọc chốt thu gọn deck (bỏ phần cài EShop và cài AI, activity 1 slide, kết thúc 2 slide, paper tính sau), phát hiện ngày trình bày ghi trong kế hoạch là sai, dời chạy lại paper sau buổi trình bày, activity làm sau cùng, ngôn ngữ chương slide, đề xuất cho AI chạy lấp các ô "chưa chạy", giao kịch bản clip cho Hương.
5. **Cách rà soát / xác minh:**
    - Mọi số liệu trên slide lấy từ User_Guide, bài audit và `scripts/ai_triage/`, mỗi slide có ghi chú nguồn; chạy lại 2 lệnh grep (A09, SSRF) trên EShop, ra đúng như bài audit; tên 10 mục OWASP kiểm trên top10.owasp.org.
    - Sửa các chỗ AI viết chưa đúng nguồn: Fix SQLi của An được kiểm bằng database thật, không phải chạy lại PoC; finding localhost chỉ là "rủi ro thấp", không phải "an toàn"; CVE-2022-30305 có cả FortiDeceptor và hai mã CWE; đơn hàng PoC #38 có giá 1, không phải miễn phí; template ghi "Prompt C chưa chạy" trong khi đã chạy lúc quay demo.
    - 4 lượt AI: Đối chiếu từng nhận định với code và bảng lỗi nhóm, không có nhận định sai. Lượt FR-10 không tính là AI tự tìm ra #44, vì comment dòng 328 trong code nói sẵn quy tắc. Gợi ý mới (race khi hủy đơn, `err.message` ở dòng 36, 305) ghi là chưa kiểm chứng.
    - Log tuần: Phát hiện script xuất log tính nhầm thông báo tự động của hệ thống là prompt; đã sửa bộ lọc và xuất lại.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

## 3. Cam đoan trung thực

Nhóm cam đoan thông tin khai báo ở trên là chính xác và đầy đủ.

| Thành viên | MSSV |
| --- | --- |
| Trần Thanh An | 23120017 |
| Hồ Thùy Hương | 23120046 |
| Nguyễn Thị Ánh Ngọc | 23120061 |
