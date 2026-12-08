# slides/: Slide seminar

Seminar_Slides: **nền trắng chữ đen, chữ to** (phòng chiếu sáng mạnh). Nộp cả Markdown nguồn + PPTX/PDF.

**Deck trình bày (tiếng Việt, 98 slide):** `Seminar_Slides_vi.html`, xuất ra `Seminar_Slides_vi.pdf` và `.pptx`. Chỉ sửa file HTML rồi xuất lại. Nhóm T09 kia không trình bày nên Group05 tự nói phần lý thuyết chung: Bìa, mục lục, 12 slide lý thuyết (kiểm thử bảo mật là gì, OWASP Top 10, công cụ và cách cài, năm bước kiểm thử bảo mật một ứng dụng web), sau đó là ba lỗ hổng, các lỗ hổng khác, tổng kết, activity và Q&A. Phím `M` đi qua 38 slide chính. HTML và PPTX trong repo không có thoại (để gửi GV và lớp). Bản có thoại (lời nói trong speaker notes) chỉ để trên máy người trình bày, trong `draft/` (không commit). Lý thuyết lấy từ bài giảng S11.1, playlist bài giảng S17 và trang OWASP Top 10:2025.

Deck 84 slide trước đây (không có phần lý thuyết, notes ghi nguồn từng slide) đã chuyển vào `archive/slides/deck84/`. Các deck cũ hơn (bản 15 slide nộp Lần 2 và bản 46 slide EN + VI) ở `archive/slides/`.

- **Xuất PDF và PPTX:** `node slides/tools/export_deck.js slides/<deck>.html`, cần Chrome và hai gói npm ghi ở đầu script. Thêm `--no-notes` để ra PPTX không có speaker notes, `--out <đường dẫn>` để ghi ra chỗ khác. PDF in bằng Chrome; PPTX dựng lại từng khối chữ, khung, ảnh theo vị trí trên trang, chữ sửa được, kèm speaker notes. PowerPoint dùng Arial và Courier New thay font của deck. Script in ra slide nào có chữ tràn khung.
- **Xuất Markdown:** `python slides/tools/export_md.py slides/Seminar_Slides_vi.html slides/Seminar_Slides_vi.md`, cần `beautifulsoup4` và `lxml`. Môn yêu cầu slide có cả bản chữ (Markdown); chạy lại sau mỗi lần sửa HTML, không sửa tay file md.
- **Cách viết slide:** Slide để trình chiếu: ít chữ, tiêu đề là câu kết luận, kết quả dùng ảnh thật (có ảnh thì ưu tiên ảnh); lệnh đầy đủ, số liệu chi tiết và nguồn để trong speaker notes. Phần lỗ hổng dạy **cách tìm** (dấu hiệu → lệnh tìm → PoC), không liệt kê lỗi. Bỏ giới hạn 15 trang (quyết định 29/10).
- **File deck cần:** `fonts/`, `img_html/` và `deck/img/`. Không đổi tên, không chuyển các thư mục này vì HTML trỏ tới chúng theo đường dẫn tương đối.
- **Kịch bản thuyết trình:** `Kich_ban_thuyet_trinh.md`.
- **Video:** Slide 77 có link playlist YouTube; timestamp nằm trong mô tả của từng video. Mã QR của quiz (slide 78) chiếu trực tiếp trên lớp nên không để trong slide.
- **Ngôn ngữ:** Môn **không bắt buộc** ngôn ngữ cho slide (Seminar_Guide chỉ bắt buộc tiếng Anh cho User_Guide, thuyết minh video và Final_Reflection). Deck chính hiện có bản tiếng Việt; bản tiếng Anh của các deck cũ ở `archive/slides/`.
- **Template:** Seminar_Guide ghi "use template" nhưng bộ tài liệu môn không có template slide → nhóm tự dựng.
- **Slide hoạt động lớp:** Deck riêng, dựa trên mẫu của môn `T09_Security_Testing_(DAST_-_SAST)_InClass.pptx` (thư mục `Seminars/InClass-Activities`).
