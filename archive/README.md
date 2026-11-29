# archive/: Bản cũ, không còn dùng

Giữ lại làm bản ghi và để đối chiếu. Không lấy file ở đây để trình bày hoặc nộp. Bản đang dùng: Slide ở `slides/`, activity ở `activity/`.

| Trong `archive/` | Trước đây ở | Là gì | Bản thay thế |
| --- | --- | --- | --- |
| `slides/Seminar_Slides.*`, `slides/Seminar_Slides_vi.*`, `slides/build_deck.js` | `slides/` | Deck 15 slide nộp Lần 2 và script dựng | `slides/Seminar_Slides_vi.html` |
| `slides/Seminar_Slides_final.*`, `slides/Seminar_Slides_final_vi.*`, `slides/deck/` | `slides/`, `slides/deck/` | Deck 46 slide EN + VI (duyệt 13/11) và nguồn dựng | `slides/Seminar_Slides_vi.html` |
| `slides/Khung_deck.md` | `slides/` | Khung và khuôn chương của các deck cũ | `slides/Seminar_Slides_vi.html` |
| `slides/deck84/Seminar_Slides_final_vi.html`, `slides/deck84/Seminar_Slides_html_vi.*` | `slides/` | Deck HTML 84 slide (chưa có phần lý thuyết), notes ghi nguồn từng slide; đường dẫn ảnh và font đã sửa để mở được từ chỗ mới | `slides/Seminar_Slides_vi.html` |
| `activity-web/` | `activity/web/` | Bản web của False-Positive Triage Sprint | Quiz Kahoot (`activity/README.md`) |

- Tài liệu khác (`admin/`, `demo/`) có thể còn ghi đường dẫn cũ, tra theo cột "Trước đây ở".
- Ảnh của deck 46 slide vẫn ở `slides/deck/img/` vì deck HTML đang dùng chung.

## Dựng lại khi cần

Chạy từ thư mục gốc repo, Git Bash. Mỗi lệnh ghi đè file sinh ra trong `archive/`.

```bash
npm install pptxgenjs@3.12.0 jszip react-icons react react-dom sharp --no-save --no-package-lock
NODE_PATH="$(pwd -W)/node_modules" node archive/slides/build_deck.js     # deck 15 slide
NODE_PATH="$(pwd -W)/node_modules" PPTX_SKILL_DIR=<thư mục skill pptx> node archive/slides/deck/build.js     # deck 46 slide
python archive/activity-web/build_web.py     # bản web
```

Nguồn của deck 46 slide là `archive/slides/deck/content.js`, mỗi chữ có hai bản `T(english, vietnamese)`. Bước áp màu theme cần skill `pptx` của Claude. Thêm thư mục đích ở cuối lệnh để không đè bản cũ. PDF xuất từ PowerPoint (File, Save As, PDF).
