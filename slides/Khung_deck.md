# Khung deck bản cuối và khuôn chương cho từng tool

Bản khung: 6/11/2026 (Ngọc). Gửi An, Hương góp ý trước khi viết chương ở W08. Buổi trình bày: **T4 25/11/2026**; Moodle trễ nhất T5 19/11 (`admin/Roadmap_W06-W12.md` mục 1).
Căn cứ: `admin/Yeu_cau_mon_hoc.md` mục 1–4 và 7 (quyết định họp 3/11), `admin/Roadmap_W06-W12.md` phụ lục B, C, E. Kịch bản lúc lên lớp: `slides/Kich_ban_thuyet_trinh.md`.

> **Cập nhật 13/11 (Ngọc duyệt deck mới, 46 slide):** Deck bản cuối giờ dựng từ một nguồn duy nhất `slides/deck/content.js` (xem `slides/README.md`); thư mục `chapters/` và slide ★ đã bỏ. Những điểm khác với khung dưới đây:
> - **Slide để trình chiếu:** Ít chữ, tiêu đề là câu kết luận, kết quả dùng ảnh thật; lệnh đầy đủ và nguồn để trong speaker notes (thay nguyên tắc 1 và 5).
> - **Video:** Một slide video chung ở cuối deck, không có slide video cuối mỗi chương (thay nguyên tắc 3 và mục 7 của khuôn chương).
> - **Record & Playback, Data-driven, Checkpoints:** Một slide chung cho cả 3 tool ở phần tổng kết, không lặp trong từng chương (bản thử, Ngọc chốt sau).
> - **Failure modes:** ≥ 3 trường hợp mỗi tool, lấy từ User_Guide §5, tiêu đề "Khi nào kết quả X dễ gây hiểu lầm".
> - **Phần 5 đổi tên "Lỗ hổng trên EShop"** (không dùng "Nhóm A", vì người nghe không biết quy ước chia việc): Mở bằng bảng "dấu hiệu → cách tìm", mỗi lỗ hổng có slide cách tìm (lệnh + output thật) rồi PoC; danh sách mã lỗi và CVE để trong notes.
> - **Việc treo (W09):** Đối chiếu OWASP Web Security Testing Guide với cách tìm từng mục, thiếu thì bổ sung.

## 1. Nguyên tắc

1. **Deck là tài liệu tự học.** GV đọc mọi thứ bắt đầu từ slide, và người mới phải làm theo được từng bước chỉ với deck + repo. Mỗi slide hướng dẫn phải có: Lệnh chép được, kết quả mong đợi (ảnh hoặc output thật) và cách đọc kết quả.
2. **Đủ mọi phần.** Có cả phần lý thuyết chung, công cụ và cách cài mà nhóm T09 kia trình bày trên lớp. Phần này để dự phòng, nên vẫn viết đầy đủ.
3. **Slide nhắc video.** Mỗi chương tool kết thúc bằng 1 slide video: tóm tắt, link, timestamp từng đoạn. Danh sách mọi video nằm trong slide tham khảo cuối deck.
4. **Không giới hạn số slide**, nhưng có **đường trình bày 15 phút**: Các slide dùng trên lớp đánh dấu ★ ở góc tiêu đề. Phần còn lại để GV và lớp tự đọc.
5. **Trình bày:** Nền trắng, chữ đen, chữ to (thân ≥ 24 pt, bảng ≥ 18 pt). Mỗi slide một ý, tối đa khoảng 6 dòng. Lệnh dài thì tách dòng.
6. **Mọi số liệu trỏ về nguồn.** Ghi chú cuối slide (speaker note) ghi mục User_Guide hoặc file trong `scripts/` mà số liệu đó lấy ra. Không đưa số chưa chạy thật.
7. **Hai bản EN + VI.** Mỗi người viết chương của mình bằng tiếng Anh hoặc tiếng Việt tùy thích; thiếu bản nào thì Ngọc dịch bổ sung (Ngọc chốt 6/11). Đặt tên `<tool>.md` (EN) và `<tool>_vi.md` (VI). Khi đã có cả hai bản, sửa bản nào thì sửa luôn bản kia.

## 2. Cấu trúc deck

**Trọng tâm là 3 chương tool (phần 2–4) và audit Nhóm A (phần 5):** Chỉ những phần này mới làm nhiều slide. Các phần còn lại giữ gọn, vì làm nhiều cũng không có ích. Không có phần cài EShop: Lớp đã biết cách cài, nên deck chỉ tập trung vào tool kiểm thử.

Số slide là ước lượng. ★ = slide dùng trên lớp.

| Phần | Nội dung | Slide (ước) | Người viết | Nguồn nội dung |
| --- | --- | --- | --- | --- |
| 0. Mở đầu | Bìa ★ (kèm link repo, User_Guide, playlist video, ký hiệu ★); vấn đề mở đầu ★ (client tự gửi `total_amount: 1` và EShop lưu đơn hàng với tổng tiền 1, PoC #38); phạm vi Nhóm A + mục lục | 3 | Ngọc | User_Guide §4.5.4, `docs/audit/A06_A09_SSRF.md` §1 |
| 1. Kiến thức chung (dự phòng) | Security testing là gì; 6 nguyên lý kèm ví dụ EShop; SAST, DAST, IAST, SCA; OWASP Top 10:2025, đánh dấu mục Nhóm A; tester, developer, SOC làm gì | 4–5 | Ngọc | User_Guide §1, bài giảng S11.1 |
| **2. Chương Semgrep (SAST)** | Theo khuôn mục 3 | 10–14 | An | User_Guide §2.2, §3.1, §4.2, §5 |
| **3. Chương OWASP ZAP (DAST)** | Theo khuôn mục 3 | 10–14 | Hương | User_Guide §2.3, §3.2, §4.1, §4.3, §5 |
| **4. Chương AI (Claude)** | Theo khuôn mục 3 | 10–14 | Ngọc | User_Guide §2.4, §3.3, §4.4, §5 |
| **5. Audit Nhóm A** | Khung 7 bước; mỗi lỗ hổng 1–2 slide (A05, A10: An; A01: Hương; A06, A09, SSRF: Ngọc); bảng "ai tìm ra lỗi nào" ★ | 9–12 | Theo mảng | User_Guide §4.5, `docs/audit/` |
| 6. Tổng hợp | So sánh 3 tool + failure modes tổng ★ | 1–2 | Ngọc ghép | User_Guide §5 |
| 7. Activity | Link/QR ★ (luật chơi và đáp án nằm sẵn trên web hoặc quiz) | 1 | Ngọc | M5 (web hoặc quiz) |
| 8. Kết thúc | Tổng kết 3 ý + Q&A ★; 1 slide tham khảo gộp: danh sách video, tài liệu tham khảo, AI disclosure, nhóm và đóng góp | 2 | Ngọc | User_Guide §7, Phụ lục A, B |

Tổng ước khoảng 50–65 slide, trong đó khoảng 12 slide ★, phần lớn nằm ở phần 2–5.

**Phần chạy lại paper: Chưa đưa vào khung.** Demo và chạy tool trên EShop là chính, paper tính sau. Ngọc xem kết quả M1 trước, rồi mới quyết định paper vào deck ở đâu và bao nhiêu slide.

## 3. Khuôn chương cho từng tool

Ba chương 2, 3, 4 dùng **cùng 7 mục, cùng thứ tự**, để người mới đọc xong một chương thì đọc được hai chương còn lại. Mục 1–6 khớp với 6 loại video ở Roadmap phụ lục C, nên mỗi mục slide có một đoạn video tương ứng.

| Mục | Slide gồm gì | Bắt buộc có | Video tương ứng |
| --- | --- | --- | --- |
| 1. Tool là gì | Tool làm gì, thuộc loại nào (SAST, DAST, AI); dùng khi nào; **không dùng được khi nào**; các khái niệm cơ bản của tool | Bảng "dùng được / không dùng được" | Khái niệm cơ bản |
| 2. Cài đặt | Từng bước cài, lệnh chính xác cho Windows (Docker trước, cách khác sau); lệnh kiểm phiên bản; ảnh kết quả; lỗi cài hay gặp | Lệnh chép được + ảnh kết quả | Setup |
| 3. Lần chạy đầu trên EShop | Lệnh chạy; ảnh output; **cách đọc output** (mỗi cột hoặc trường nghĩa là gì); kết quả mong đợi (số finding) | Người mới chạy ra đúng con số đó | Demo đơn giản |
| 4. Nâng cao | Custom rule (Semgrep), Automation Framework (ZAP), prompt template (AI); lệnh + kết quả trước và sau | Chạy lại được từ file trong `scripts/` | Demo phức tạp |
| 5. Record & Playback, Data-driven, Checkpoints | 3 phần môn yêu cầu, mỗi phần: làm thế nào, file nào, kết quả | Đủ cả 3 phần, hoặc ghi rõ phần nào tool khác đảm nhận | Data-driven |
| 6. Tool không xử lý được | Từng failure mode: tình huống trên EShop, tool báo gì, thực tế là gì, cách phòng | ≥ 2 trường hợp có bằng chứng EShop | Trường hợp không xử lý được |
| 7. Video của chương | Tóm tắt video (2–3 dòng); link; bảng timestamp từng đoạn | Link + timestamp | |

Gợi ý nội dung đã có sẵn cho từng tool (để mỗi người bắt đầu, không phải giới hạn):

| Mục | Semgrep (An) | ZAP (Hương) | AI (Ngọc) |
| --- | --- | --- | --- |
| 1 | Đọc code không cần chạy app; rule + ruleset; không thấy lỗi logic | Tấn công app đang chạy; spider, passive, active scan; baseline không đăng nhập | Đọc output của tool + code; nhãn REAL / FP / NEED MORE INFO; không thay được bước kiểm chứng của người |
| 2 | Docker + pip (§2.2) | Docker image + ZAP Desktop (§2.3) | Claude Code, prompt template, tạo input 13 ruleset (§2.4) |
| 3 | `p/owasp-top-ten` trên EShop (§3.1) | Baseline web + API (§3.2) | Prompt A trên 13 finding (§3.3) |
| 4 | Custom rule `scripts/semgrep_eshop_rules.yaml` (§4.2) | Automation Framework + checkpoint A01 (§4.3) | Prompt C (fix AI vs fix thật), Prompt D (logic coupon) (§4.4) |
| 5 | Rule file lưu lại; `semgrep --test`; mã thoát `--error` | `requestor` phát lại 7 request; CSV `a01_bola_orders.csv`; `responseCode` (§4.1) | Cùng một prompt cho nhiều finding; so với nhãn tham chiếu |
| 6 | Tên ruleset không phản ánh độ phủ; 7/13 finding cùng 1 gốc (§5) | Baseline báo 0 lỗi A01 dù cả 5 lỗi khai thác được | Gọi localhost là "safe"; ghép sai OWASP/CWE (§5) |

## 4. Ba kiểu slide dùng lại

**Slide bước** (dùng nhiều nhất ở mục 2–5):

```markdown
## Semgrep, step 2: Run the OWASP ruleset on EShop

Goal: Get the first list of findings.

    MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W):/src" -w /src \
      semgrep/semgrep:1.180.0 semgrep scan --config p/owasp-top-ten \
      eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin

Expected: "Ran 75 rules on 50 files: 3 findings", all `hardcoded-jwt-secret`.
Read it: Each block = rule id, file:line, matched code.
Notice: None of the 7 in-scope A05/A10 bugs is reported (see step 3: custom rules).

<!-- Source: User_Guide §3.1; screenshot admin/weekly/W04/23120017/02_semgrep_scan_summary.png -->
```

Lệnh và số liệu trong ví dụ lấy từ User_Guide §3.1 (lần chạy W04 của An). Khi viết, mỗi người chép đúng lệnh và số đã chạy thật.

**Slide failure mode** (mục 6): Tiêu đề "When <tool> misleads: <tình huống>"; 3 dòng "Tool says / Reality / How to guard"; ghi chú nguồn.

**Slide video** (mục 7): Tiêu đề "Video: <tên>"; tóm tắt 2–3 dòng; link; bảng `mm:ss | đoạn | nội dung`. Link và timestamp điền CN 15/11 sau khi dựng video; trước đó để chỗ trống có ghi `<!-- TODO video link -->`.

## 5. Cách làm và hạn

- **File:** Mỗi người viết chương của mình trong file riêng để không đụng nhau: `slides/chapters/semgrep.md` (An), `slides/chapters/zap.md` (Hương), `slides/chapters/ai.md` + `ai_vi.md` (Ngọc, đã có bản nháp trên nhánh `ngoc/chapter-ai`, dùng làm ví dụ), viết theo cú pháp Marp giống `slides/Seminar_Slides.md`. Bản tiếng Việt thêm đuôi `_vi`. Ngọc ghép vào `Seminar_Slides.md` và dựng PPTX; người viết chương không phải sửa `build_deck.js`.
- **Nhánh:** Mỗi người một nhánh (`an/slides`, `huong/slides`), một PR khi chương xong.
- **Hạn (theo Roadmap, lập lại 6/11 theo ngày trình bày 25/11; ngày của An, Hương là đề xuất):** Chương bản đủ (kèm slide audit mảng mình) **T3 10/11**; Ngọc ghép deck EN **T5 12/11 – T6 13/11**; slide video có link + timestamp **CN 15/11** (sau khi video đăng YouTube); xong mọi thứ và tập dượt lần 1 **CN 15/11**.
- **Cần An, Hương trả lời trước T7 7/11:**
  1. Khuôn 7 mục có hợp với tool của bạn không? Mục nào cần đổi?
  2. Phần audit lỗ hổng của bạn (phần 5) muốn viết chung file chương hay file riêng?
- **Cập nhật 12/11 (Ngọc chốt):** Để slide không bị chặn, Ngọc soạn luôn chương Semgrep (`semgrep.md`) và ZAP (`zap.md`) từ phần An, Hương đã viết trong User_Guide và `scripts/`, cùng slide audit `audit_a05_a10.md` (An) và `audit_a01.md` (Hương), EN + VI. **An và Hương duyệt chương của mảng mình** và sửa nếu có gì khác (sửa thẳng file chương, rồi chạy lại `python slides/build_md_deck.py`). Phần audit viết file riêng. Deck ghép: `slides/Seminar_Slides_final.md` + `_final_vi.md`.
