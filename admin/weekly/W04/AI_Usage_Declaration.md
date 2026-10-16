# AI Usage Declaration — Group05 — Tuần thực hành 04 (12–16/10/2026)

- **Môn học:** Testing — CQ2023/3 — GV Lâm Quang Vũ · GVTH Hồ Tuấn Thanh.
- **Chủ đề:** T09 Security Testing (DAST/SAST). SUT: EShop.
- **Phạm vi báo cáo:** Tuần thực hành 4 (Thứ Hai 12/10 → Thứ Sáu 16/10/2026).

> Khai báo chung cho cả nhóm, tách mục theo từng thành viên. Chat log đầy đủ ở Phụ lục (mỗi người một file).

## 1. Tổng quan nhóm

| MSSV | Họ tên | Công cụ AI đã dùng | Cấp độ AI (1–5) | Chat log |
| --- | --- | --- | --- | --- |
| 23120017 | Trần Thanh An | Claude Code (Anthropic) | Cấp 4 – AI hỗ trợ sản xuất | `23120017_prompt_log.md` |
| 23120046 | Hồ Thùy Hương | Claude Code (Anthropic) | Cấp 4 – AI hỗ trợ sản xuất | `23120046_prompt_log.md` |
| 23120061 | Nguyễn Thị Ánh Ngọc | Claude Code (Anthropic) | Cấp 4 – AI hỗ trợ sản xuất | `23120061_prompt_log.md` |

## 2. Khai báo theo từng thành viên

### 2.1. Trần Thanh An (23120017)

1. **Công cụ AI:** Claude Code (Anthropic).
2. **Giai đoạn có dùng AI:**
    - [x] Brainstorm
    - [x] Viết nháp
    - [x] Phản hồi / review
    - [x] Sửa chữa
    - [x] Code: Lệnh Semgrep/grep, script xuất log
    - [x] Phân tích dữ liệu: Triage finding
    - [x] Khác: Đọc mã nguồn EShop
3. **Nhiệm vụ chính giao cho AI:**
    - Tóm tắt phạm vi của mình (A05 + A10) từ phân công / roadmap / bảng lỗi gộp.
    - So sánh 3 cách cài Semgrep trên Windows (Docker / WSL / Python) và chọn Docker.
    - Chạy Semgrep `p/owasp-top-ten` trên EShop, xuất kết quả text + JSON.
    - Đối chiếu từng finding để phân loại FN/FP.
    - Chạy grep SAST thủ công rồi so với Semgrep.
    - Xuất prompt log.
4. **Phần cụ thể AI đóng góp:** Hỗ trợ cài & chạy Semgrep (Docker), xuất kết quả, lập bảng triage, viết lệnh grep đối chiếu. **AI KHÔNG quyết định thay:** việc chọn phương án cài và kết luận FN/FP cuối cùng do An tự kiểm.
5. **Cách rà soát / xác minh:** Chạy lại `semgrep --version` (1.180.0) + tự xem output; yêu cầu AI mở code trong `eshop-sut/` xác minh từng file:dòng (nhờ đó phát hiện lệch số dòng ở mục #26); tự kiểm lệnh grep #61 (bản đầu khớp nhầm chữ `error`, sửa lại cho khớp danh sách tay). Ghi rõ phần giải thích Semgrep bỏ sót mới là giả thuyết, chưa kiểm chứng.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

### 2.2. Hồ Thùy Hương (23120046)

1. **Công cụ AI:** Claude Code (Anthropic).
2. **Giai đoạn có dùng AI:**
    - [x] Brainstorm
    - [x] Viết nháp
    - [x] Phản hồi / review
    - [x] Sửa chữa
    - [x] Code: Dựng EShop, chạy ZAP, git
    - [x] Phân tích dữ liệu: Triage ZAP
    - [x] Khác: Đọc mã nguồn, `curl` kiểm chứng
3. **Nhiệm vụ chính giao cho AI:**
    - Clone repo, cấu hình git (`thhuon`), tóm tắt CONTRIBUTING, tạo nhánh.
    - Đối chiếu proposal Lần 1 với danh sách lỗi để tách đúng phần của mình trong danh sách khảo sát tuần 3 (lỗi 01–04 Injection + 13–14 Cryptographic).
    - Dựng EShop chạy local (xử lý lỗi Vite cần Node ≥ 20).
    - Chạy ZAP baseline (Docker, 2.17.0) trên web `:5173` + API `:3000`, xuất HTML/JSON/MD + ảnh.
    - Triage cảnh báo ZAP theo A01.
    - Xuất prompt log.
4. **Phần cụ thể AI đóng góp:** Hỗ trợ dựng môi trường, chạy ZAP, xuất báo cáo, lập bảng triage. **AI KHÔNG quyết định thay:** việc tự quyết phần nào của danh sách lỗi là của mình (dựa trên proposal).
5. **Cách rà soát / xác minh:** Yêu cầu AI mở `eshop-sut/backend/server.js` xác nhận STT 1–5 theo file:dòng (cả 5 khớp bảng gộp); kiểm cảnh báo ZAP bằng `curl -I` (CORS `*`, `X-Powered-By: Express` là thật; CSP 10055 chỉ có trên trang 404 mặc định); xác định false positive (`?token=` là WebSocket HMR của Vite; comment/timestamp nằm trong `node_modules`). Việc tái hiện từng lỗi bằng request thủ công chưa làm (để 17–18/10).
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

### 2.3. Nguyễn Thị Ánh Ngọc (23120061)

1. **Công cụ AI:** Claude Code (Anthropic).
2. **Giai đoạn có dùng AI:**
    - [x] Brainstorm
    - [x] Outline
    - [x] Viết nháp
    - [x] Phản hồi / review
    - [x] Sửa chữa
    - [ ] Code
    - [ ] Phân tích dữ liệu
    - [x] Khác: Đối chiếu nguồn, đọc mã nguồn EShop
3. **Nhiệm vụ chính giao cho AI (tóm tắt, log đầy đủ ở Phụ lục):**
    - Đọc tài liệu đề bài + mã nguồn EShop, xác định nội dung cần chuẩn bị cho seminar.
    - Khảo sát & gộp OWASP Top 10 (2021 + 2025) với API Security Top 10 (2023); đối chiếu từng loại với mã nguồn EShop.
    - Gộp danh sách lỗi của các thành viên thành một bảng chung (Markdown + Excel) + đánh giá feasibility demo.
    - Dựng khung repo (README, CONTRIBUTING, phân công).
4. **Phần cụ thể AI đóng góp:** Soạn nháp proposal Lần 1; dựng ma trận so sánh công cụ; gộp & sắp xếp bảng lỗ hổng; dựng file Excel/Markdown; dựng khung repo và bảng phân công. **AI KHÔNG quyết định thay:** việc chọn công cụ demo, cách chia nhóm, nhận Nhóm A (do nhóm tự quyết).
5. **Cách rà soát / xác minh output AI:** Đối chiếu số liệu công cụ với trang chính thức (semgrep.dev: Pricing, việc đổi tên Assistant → Multimodal); đọc trực tiếp mã nguồn EShop để xác nhận từng lỗ hổng (file:dòng); chạy `npm audit` kiểm tra thư viện; kiểm chứng từng cụm nhận xét (review) trước khi đưa vào tài liệu.
6. **Trích dẫn (IEEE):** [1] Anthropic, "Claude Code," [Large language model], 2026. [Online]. Available: https://claude.ai

## 3. Cam đoan trung thực

Nhóm cam đoan thông tin khai báo ở trên là chính xác và đầy đủ.

| Thành viên | MSSV |
| --- | --- |
| Trần Thanh An | 23120017 |
| Hồ Thùy Hương | 23120046 |
| Nguyễn Thị Ánh Ngọc | 23120061 |
