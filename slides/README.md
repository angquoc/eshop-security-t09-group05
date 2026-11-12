# slides/: Slide seminar

Seminar_Slides: **nền trắng chữ đen, chữ to** (phòng chiếu sáng mạnh). Nộp cả Markdown nguồn + PPTX/PDF.

Bản cuối: Bỏ giới hạn 15 trang (quyết định 29/10); làm lại deck đầy đủ để người mới tự làm theo được (họp 3/11). Khung deck và khuôn chương: `Khung_deck.md`. Dàn ý thuyết trình: `Kich_ban_thuyet_trinh.md`. `Seminar_Slides.md` / `.pptx` / `.pdf` (15 trang) vẫn là bản nộp Lần 2.

**Deck bản cuối (đang làm):** Viết từng chương trong `chapters/` (`<chương>.md` EN, `<chương>_vi.md` VI), rồi ghép bằng `python slides/build_md_deck.py` → `Seminar_Slides_final.md` + `Seminar_Slides_final_vi.md` (69 slide mỗi bản, ngày 12/11). **Chỉ sửa file chương**, không sửa file ghép (bị ghi đè mỗi lần chạy). Thứ tự chương nằm trong biến `CHAPTERS` của script.

**PPTX + PDF bản cuối:** `node slides/build_pptx.js` (cần `npm install pptxgenjs@3.12.0 --no-save --no-package-lock`) đọc thẳng các file chương → `Seminar_Slides_final.pptx` + `_final_vi.pptx`: Chữ sửa được, nền trắng chữ đen, cùng kiểu chữ và màu với deck Lần 2; mỗi slide tự chọn cỡ chữ lớn nhất còn vừa khung; ghi chú `<!-- -->` của slide vào speaker notes, chỗ `TODO` hiện chữ đỏ `[TODO]`. PDF xuất từ PowerPoint (File → Save As → PDF). Sửa chương xong thì chạy lại cả 2 script (`build_md_deck.py` và `build_pptx.js`), rồi xuất lại PDF.

- Ngôn ngữ: Môn **không bắt buộc** ngôn ngữ cho slide (Seminar_Guide chỉ bắt buộc tiếng Anh cho User_Guide, thuyết minh video và Final_Reflection). Nhóm làm **2 bản song song**: `Seminar_Slides.md` (tiếng Anh) và `Seminar_Slides_vi.md` (tiếng Việt). Sửa bản nào thì sửa luôn bản kia cho khớp. Chương của từng người (`chapters/`): Viết EN hoặc VI tùy người, Ngọc dịch bổ sung bản còn thiếu.
- Template: Seminar_Guide ghi "use template" nhưng bộ tài liệu môn không có template slide → nhóm tự dựng.
- Deck trình chiếu: `Seminar_Slides.pptx` (EN) và `Seminar_Slides_vi.pptx` (VI), chữ sửa được, tạo bằng `node slides/build_deck.js` (cần `npm install pptxgenjs@3.12.0`). PDF xuất từ PowerPoint (File → Save As → PDF). Nội dung trong `build_deck.js` khớp với 2 file `.md`; sửa nội dung thì sửa cả 3. Link video: điền `VIDEO_URL` ở đầu `build_deck.js` rồi chạy lại.
- Slide hoạt động lớp: Deck riêng, dựa trên mẫu của môn `T09_Security_Testing_(DAST_-_SAST)_InClass.pptx` (thư mục `Seminars/InClass-Activities`).
