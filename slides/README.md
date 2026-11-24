# slides/: Slide seminar

Seminar_Slides: **nền trắng chữ đen, chữ to** (phòng chiếu sáng mạnh). Nộp cả Markdown nguồn + PPTX/PDF.

**Deck đang chỉnh sửa (bản chính, tiếng Việt, 84 slide):** `Seminar_Slides_final_vi.html`; bản xuất từ file này: `Seminar_Slides_html_vi.pdf` và `.pptx`. Chỉ sửa file HTML rồi xuất lại. Các deck khác (bản 15 slide nộp Lần 2 và bản 46 slide EN + VI) đã chuyển vào `slides/archive/`.

Bản cuối: Bỏ giới hạn 15 trang (quyết định 29/10); làm lại deck đầy đủ để người mới tự làm theo được (họp 3/11). Khung deck và khuôn chương: `Khung_deck.md`. Dàn ý thuyết trình: `Kich_ban_thuyet_trinh.md`. `slides/archive/Seminar_Slides.md` / `.pptx` / `.pdf` (15 trang) là bản nộp Lần 2.

**Deck 46 slide (Ngọc duyệt 13/11, không còn là bản chính):** `slides/archive/Seminar_Slides_final.pptx` / `.pdf` / `.md` (EN) và `Seminar_Slides_final_vi.*` (VI). Thay cho deck 69 slide ngày 12/11 (`chapters/`, `build_md_deck.py`, `build_pptx.js` đã bỏ; xem lại trong lịch sử git nếu cần).

- **Nguồn của deck 46 slide:** `deck/content.js`, mỗi slide một mục, mọi chữ viết cả hai bản `T(english, vietnamese)`. Ảnh kết quả thật (cắt từ ảnh minh chứng trong `admin/weekly/`, `report/img/`) nằm trong `deck/img/`. **Chỉ sửa `content.js`**, không sửa các file `Seminar_Slides_final*` (bị ghi đè mỗi lần dựng).
- **Cách viết slide:** Slide để trình chiếu: ít chữ, tiêu đề là câu kết luận, kết quả dùng ảnh thật (có ảnh thì ưu tiên ảnh); lệnh đầy đủ, số liệu chi tiết và nguồn để trong speaker notes (`notes`). Phần lỗ hổng dạy **cách tìm** (dấu hiệu → lệnh tìm → PoC), không liệt kê lỗi.
- **Dựng lại** (ở thư mục gốc repo, Git Bash; cần skill `pptx` của Claude cho bước áp màu theme):

  ```bash
  npm install pptxgenjs@3.12.0 jszip react-icons react react-dom sharp --no-save --no-package-lock   # một lệnh duy nhất
  NODE_PATH="$(pwd -W)/node_modules" PPTX_SKILL_DIR=<thư mục skill pptx> node slides/deck/build.js
  ```

  Script ghi `Seminar_Slides_final(.pptx|.md)` và `Seminar_Slides_final_vi(.pptx|.md)` vào `slides/`. PDF xuất từ PowerPoint (File → Save As → PDF). Muốn xem thử mà không đè bản chính: thêm thư mục đích ở cuối lệnh, ví dụ `node slides/deck/build.js slides/deck/preview` (không commit thư mục này).
- **Video:** Slide 77 có link playlist YouTube; timestamp nằm trong mô tả của từng video. Mã QR của quiz (slide 78) chiếu trực tiếp trên lớp nên không để trong slide.

- Ngôn ngữ: Môn **không bắt buộc** ngôn ngữ cho slide (Seminar_Guide chỉ bắt buộc tiếng Anh cho User_Guide, thuyết minh video và Final_Reflection). Nhóm làm **2 bản song song** EN + VI; ở bản cuối, cả hai sinh từ cùng `deck/content.js` nên luôn khớp nhau.
- Template: Seminar_Guide ghi "use template" nhưng bộ tài liệu môn không có template slide → nhóm tự dựng.
- Deck Lần 2 (đã chuyển vào `slides/archive/`): `Seminar_Slides.pptx` (EN) và `Seminar_Slides_vi.pptx` (VI), chữ sửa được, tạo bằng `node slides/build_deck.js` (cần `npm install pptxgenjs@3.12.0`). PDF xuất từ PowerPoint (File → Save As → PDF). Nội dung trong `build_deck.js` khớp với 2 file `.md`; sửa nội dung thì sửa cả 3. Link video: điền `VIDEO_URL` ở đầu `build_deck.js` rồi chạy lại.
- Slide hoạt động lớp: Deck riêng, dựa trên mẫu của môn `T09_Security_Testing_(DAST_-_SAST)_InClass.pptx` (thư mục `Seminars/InClass-Activities`).
