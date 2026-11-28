# slides/: Slide seminar

Seminar_Slides: **nền trắng chữ đen, chữ to** (phòng chiếu sáng mạnh). Nộp cả Markdown nguồn + PPTX/PDF.

**Deck 84 slide (bản chính cũ, tiếng Việt):** `Seminar_Slides_final_vi.html`; bản xuất từ file này: `Seminar_Slides_html_vi.pdf` và `.pptx`. Chỉ sửa file HTML rồi xuất lại. Các deck khác (bản 15 slide nộp Lần 2 và bản 46 slide EN + VI) đã chuyển vào `archive/slides/`.

**Deck chính thức (100 slide, trước đây là deck dự phòng):** `Seminar_Slides_backup_vi.html`, xuất ra `Seminar_Slides_backup_vi.pdf` và `.pptx`. Từ 28/11/2026 nhóm trình bày bằng deck này; góp ý của GV sau buổi demo thử (số slide trong góp ý) tính theo deck này. Ban đầu deck này dùng khi nhóm T09 kia không trình bày 10 phút lý thuyết chung: Bìa, mục lục, 12 slide lý thuyết (kiểm thử bảo mật là gì, OWASP Top 10, công cụ và cách cài, năm bước kiểm thử bảo mật một ứng dụng web), sau đó là deck chính (bỏ slide 3, 4, 5, 7 vì phần lý thuyết đã có). Phím `M` đi qua 33 slide. HTML và PPTX trong repo không có thoại (để gửi GV và lớp). Bản có thoại (lời nói trong speaker notes) chỉ để trên máy người trình bày, trong `draft/` (không commit); thao tác màn hình, lệnh dự phòng và nguồn xem ở kịch bản và deck chính. Sửa deck chính hoặc kịch bản thì sửa cả bản này. Lý thuyết lấy từ bài giảng S11.1, playlist bài giảng S17 và trang OWASP Top 10:2025.

- **Xuất PDF và PPTX:** `node slides/tools/export_deck.js slides/<deck>.html`, cần Chrome và hai gói npm ghi ở đầu script. Thêm `--no-notes` để ra PPTX không có speaker notes, `--out <đường dẫn>` để ghi ra chỗ khác. PDF in bằng Chrome; PPTX dựng lại từng khối chữ, khung, ảnh theo vị trí trên trang, chữ sửa được, kèm speaker notes. PowerPoint dùng Arial và Courier New thay font của deck. Script in ra slide nào có chữ tràn khung.
- **Cách viết slide:** Slide để trình chiếu: ít chữ, tiêu đề là câu kết luận, kết quả dùng ảnh thật (có ảnh thì ưu tiên ảnh); lệnh đầy đủ, số liệu chi tiết và nguồn để trong speaker notes. Phần lỗ hổng dạy **cách tìm** (dấu hiệu → lệnh tìm → PoC), không liệt kê lỗi. Bỏ giới hạn 15 trang (quyết định 29/10).
- **File deck cần:** `fonts/`, `img_html/` và `deck/img/`. Không đổi tên, không chuyển các thư mục này vì HTML trỏ tới chúng theo đường dẫn tương đối.
- **Kịch bản thuyết trình:** `Kich_ban_thuyet_trinh.md`.
- **Video:** Slide 77 có link playlist YouTube; timestamp nằm trong mô tả của từng video. Mã QR của quiz (slide 78) chiếu trực tiếp trên lớp nên không để trong slide.
- **Ngôn ngữ:** Môn **không bắt buộc** ngôn ngữ cho slide (Seminar_Guide chỉ bắt buộc tiếng Anh cho User_Guide, thuyết minh video và Final_Reflection). Deck chính hiện có bản tiếng Việt; bản tiếng Anh của các deck cũ ở `archive/slides/`.
- **Template:** Seminar_Guide ghi "use template" nhưng bộ tài liệu môn không có template slide → nhóm tự dựng.
- **Slide hoạt động lớp:** Deck riêng, dựa trên mẫu của môn `T09_Security_Testing_(DAST_-_SAST)_InClass.pptx` (thư mục `Seminars/InClass-Activities`).
