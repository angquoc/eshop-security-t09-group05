# Sửa slide theo góp ý GVTH và gửi lại (28/11 đến 29/11/2026)

Góp ý gốc của buổi trình bày thử 27/11: `admin/weekly/W10/23120061/Trinh_bay_thu_GVTH.md`.

## 1. Cách làm

1. Tối 28/11: AI liệt kê các slide phần mình cần sửa kèm nội dung sửa. Mình duyệt từng ý trước khi cho sửa.
2. Rạng sáng 29/11: Nhóm T09 kia bỏ seminar (đã xác nhận với GV khi họp), nên deck dự phòng có phần lý thuyết thành deck chính, 30 phút. Deck 84 slide cũ chuyển vào `archive/slides/deck84/`. PR #47, mình merge 29/11.
3. Trưa 29/11: Ba chương lỗ hổng dựng lại theo một khung chung 9 bước. Mình xem từng slide trên HTML và trả lại nhiều lượt. PR #49 (98 slide), mình merge 1/12.
4. Chiều 29/11: Liệt kê slide đã sửa theo từng góp ý (mục 3), soạn thư, gửi lại GVTH bản PDF, PPTX kèm link Drive.

## 2. Những chỗ mình sửa hướng AI

Số slide theo bản đang sửa ở từng lượt (deck đổi từ 91 lên 105 rồi chốt 98 slide), nên không khớp hẳn bản cuối.

| Slide | AI đề xuất hoặc đã làm | Mình quyết |
| --- | --- | --- |
| 14 (quy trình) | Đổi tiêu đề, thêm bước đầu | Hỏi lại lý do; giữ nguyên slide |
| 8 | Đổi "vòng đời phần mềm" thành "SDLC" | Giữ "vòng đời phần mềm" |
| 9 | Giữ tên Semgrep, ZAP | Bỏ tên công cụ vì đang nói tổng quát; sau đó yêu cầu giữ hai cột so sánh, ý nào của bên nào thì cùng hàng |
| 10, 11 | Đưa slide 11 lên trước slide 10 | Không đảo: Nói tổng quan, rồi lý do bổ trợ, rồi mới tới chọn công cụ |
| 3, 4 | Giữ thứ tự cũ | Nêu lại lần hai vì mạch bị đứt (nói "test đạt khi tấn công bị chặn" rồi nhảy sang khái niệm); slide khái niệm chuyển xuống trước phần demo |
| 7, 8 | Tên đầy đủ SAST, DAST, IAST để một dòng nhỏ riêng | Ghi trong ngoặc, cùng dòng, cùng font như slide 13 |
| 59 | "server.js:299 lấy total_amount từ request" | Người xem không biết dòng 299 là gì, phải cho thấy code; chỉ cần nói FR-08 là gì |
| 63, 64 | Hai slide riêng, dùng mã FR mà không giải thích | Gộp lại, giải thích mã FR |
| Phần AI | Slide nói theo Prompt A, Prompt D | Hỏi có nên viết theo skill; tên nội bộ nào cũng phải giải thích để người chỉ đọc slide vẫn hiểu. Viết lại theo 4 skill |
| Cả 3 chương | Mỗi chương một thứ tự riêng | Mình thấy phần Injection lặp, vòng vo, và đề nghị ba chương theo cùng một format. Từ đó có khung chung 9 bước (mục 4) |
| 18, 25 | Ảnh output để nguyên | Chỉ rõ phần tester cần đọc ngay trên ảnh; hai phần dễ lẫn thì đổi màu; chú thích phải đủ to |
| 71 | Ghi kết quả quét 13 ruleset | Hỏi vì sao lần quét của mình ra lỗi mà của An không ra, để slide nói đúng hai lần quét khác nhau ở đâu |
| 73 | Khoanh đỏ trên ảnh | Bỏ khoanh, rối mắt vì chữ trong ảnh nhỏ |
| 73, 74 | Hai slide trùng nội dung | Gộp |
| 78 (A10) và slide của An, Hương | Sửa luôn | Để hai bạn tự sửa, tránh conflict; chỗ nào dính phần hai bạn thì tạm để, họ không sửa thì mình sửa |
| 17 (PPTX) | | Mình phát hiện chữ bị đè ở phần Reflected XSS. Lỗi do script xuất PPTX vẽ nhãn thành ô riêng; đã sửa script và xuất lại (`db156c1`, PR #49), 7 slide đổi |

## 3. Danh sách slide đã sửa theo từng góp ý

Số slide theo bản 98 slide (`slides/Seminar_Slides_vi.pdf`, commit `db156c1`). Đây là danh sách mình dùng khi gửi GVTH.

| Góp ý của GVTH | Đã sửa ở |
| --- | --- |
| Slide dài, khó hiểu, lộn thứ tự | Ba chương lỗ hổng đi cùng một thứ tự 9 bước (mục 4). Tiêu đề là đề mục ngắn, không còn là câu nói |
| Mỗi lỗi phải nêu định nghĩa | Trang mở đầu mỗi chương có định nghĩa ngắn (16, 37, 64); slide khái niệm 17 (SQL injection, XSS), 38 (phân quyền), 65 (Insecure Design); A10, A09, SSRF ở 84 đến 87 |
| Bắt đầu từ output tester cần | Slide "Output tester cần" ngay sau slide khái niệm (18, 39, 66) |
| Thêm hình chụp, bớt chữ do AI soạn | Ảnh chụp thật (terminal, ZAP Desktop, output của skill), chỗ cần nhìn có khoanh hoặc đánh số: 9, 26, 43, 49 đến 55, 73. Slide có ảnh chỉ giữ câu dẫn và một câu kết |
| Thuật ngữ về tiếng Anh | Giữ thuật ngữ tiếng Anh; SAST, DAST, SCA, IAST ghi tên đầy đủ (7); thuật ngữ dùng suốt buổi gom ở 14 |
| Ghi tên bài báo đầy đủ dưới slide | 16, 22, 64, 69, 83 |
| Injection (góp ý chi tiết, xem `admin/weekly/W10/23120017.md`) | Tách stored và reflected XSS, ví dụ ngoài EShop có nhãn và nguồn (17); lọc 6 chỗ cần xem (20); dòng 144 có ảnh (26, 27); nhãn `ruleid`, `ok` (30); rule có sẵn, cấu trúc rule, tự viết rule, tùy chỉnh rule (24, 25, 28, 29) |
| Phân quyền (theo góp ý chung) | Đủ 31 route, khoanh 17 route cần kiểm (42, 43); ảnh ZAP Desktop từng bước Record & Playback và Fuzzer (49 đến 54); rule có sẵn và tự viết rule cho ZAP (56 đến 60) |
| Insecure Design (theo góp ý chung) | Phần AI theo 4 skill, đúng thứ tự dùng (72 đến 81); kết luận của AI kiểm lại bằng request thật (75, 77, 79) |

Lúc gửi còn thiếu (AI báo trước, mình biết khi gửi): Chương phân quyền (37, 45, 63) vẫn ghi tên bài báo ngắn; 3 ảnh ZAP chờ Hương (Add Payload kiểu File, gửi lại `GET /api/admin/users`, slide tự viết rule cho ZAP).

## 4. Khung chung 9 bước (PR #49)

1. Khái niệm.
2. Output tester cần.
3. Cách tìm.
4. Tiêu chí chọn công cụ, vì sao chọn.
5. Công cụ hoạt động ra sao.
6. Demo.
7. Kết quả và PoC.
8. Cách sửa.
9. Giới hạn và best practice.

PR #49 đổi 29 file trong 6 commit, mỗi phần deck một commit (lý thuyết, Injection, phân quyền, Insecure Design, xuất lại, sửa PPTX). Ảnh mới đều chụp thật:
- Terminal chạy trên EShop ở máy (ví dụ `inj_out_union.png`, `inj_finding_144_file_marked.png`, `a10_grep_counts_marked.png`, `a06_fr_list_marked.png`); database EShop trả về như cũ sau khi chụp.
- Ảnh ZAP Desktop do Hương cung cấp, mình đánh số trên ảnh cho khớp bảng (`zap_*_marked.png`).
- PR #47 thêm 11 ảnh output thật của A06, A09, SSRF và 4 skill (`slides/deck/img/`).

## 5. Gửi lại GVTH (29/11)

Gửi file PDF (98 slide, khoảng 9 MB) và PPTX, kèm link Drive để thầy nhận xét. Repo để private nên không gửi link GitHub.

Thư dưới đây là bản AI soạn theo yêu cầu của mình (log prompt 3.1). Mình chỉnh lại trước khi gửi, nên bản đã gửi có thể khác vài chỗ.

```text
Dạ em chào Thầy,

Nhóm em đã sửa slide theo góp ý của Thầy trong buổi trình bày thử sáng thứ Sáu 27/11. Em gửi Thầy bản đã sửa trong file đính kèm. Thầy cũng có thể xem và nhận xét trực tiếp trên Google Drive tại link sau:
[link Drive]

Những chỗ nhóm em đã sửa:
- Ba chương lỗ hổng đi theo cùng một thứ tự: Định nghĩa lỗi, output tester cần, cách tìm, tiêu chí chọn tool, cách tool hoạt động, demo, kết quả và PoC, cách sửa, giới hạn và best practice.
- Thuật ngữ giữ nguyên tiếng Anh, ví dụ XSS, test case.
- Bài báo trích dẫn ghi tên đầy đủ ngay dưới slide.
- Bớt chữ, thêm ảnh chụp thật từ terminal và ZAP Desktop. Ảnh có đánh số khớp với bảng giải thích.
- Tiêu đề slide đổi thành đề mục ngắn để người nghe biết đang ở phần nào.
- Phần AI viết lại theo 4 skill, theo đúng thứ tự dùng khi kiểm thử.

Bản này có 98 slide, trong đó 45 slide trình bày chính.

Nhóm em mong Thầy góp ý thêm để nhóm sửa trước buổi trình bày thứ Tư 2/12.

Em cảm ơn Thầy.
```
