# Prompt Log: Hồ Thùy Hương (23120046), tuần W09

Tuần: T7 14/11 – T6 20/11/2026 (lớp nghỉ tuần này). Nguyên văn các phiên làm việc với Claude Code cho seminar (giờ VN, UTC+7), trích tự động từ transcript của Claude Code. Mỗi entry gồm giờ gửi / nhận, prompt nguyên văn và output nguyên văn (các lệnh công cụ hiện thành dòng `Bash <mô tả>`). Cùng phiên này có các prompt của bài tập HW04 (môn Kiểm chứng phần mềm, bài cá nhân), không thuộc seminar nên không đưa vào đây.

## Prompt001 – Claude Code (claude-opus-5-5)

- **Prompt sent:** 15:13 20/11/2026
- **Output received:** 15:14 20/11/2026
- **Feature / step:** W09 – weekly task check
- **Purpose:** Liệt kê việc seminar của mình trong tuần W09 theo lịch mới (Ngọc lùi lịch 20/11)
- **Prompt (verbatim):**

```text
check các việc tôi cần làm trong tuần này cho seminar
```

- **AI output (verbatim):**

```text
Bash Inspect the seminar folder and repo
Bash List branches, admin folder and general requirements
Bash Read the roadmap and weekly notes
Bash Read today's schedule change on main
Bash Read the updated W09-W10 plan on main
Đang đối chiếu lịch mới (Ngọc lùi lịch hôm nay 20/11) với phần việc của bạn. Mình kiểm tra thêm PR đang mở, weekly W09 và User_Guide.
Bash Check open PRs and weekly folders
Bash Read requirement changes and Hương's W08 note
Bash Check Hương's seminar activity this week
Bash Check the video list and demo folder on main
Bash Read video script and video list headers
Bash Read W08 work done and look for ZAP clips
Tuần này là W09 (T7 14/11 – T6 20/11). Hôm nay Ngọc vừa lùi lịch 1 tuần vì lớp nghỉ: buổi trình bày dời sang **T4 2/12**, Moodle dời sang **T5 26/11**. Riêng weekly W09 vẫn phải nộp **24h tối nay**. Việc của bạn như sau:

**Hạn hôm nay, T6 20/11**
1. **Ghi chú tuần W09:** tạo `admin/weekly/W09/23120046.md` và `23120046_prompt_log.md`, kèm PDF như W08, để Ngọc gộp vào `Group05-09.zip` trước 24h.
   - Thư mục `W09` chưa có trên `main`.
   - Từ 14/11 đến nay bạn chưa có commit seminar nào, nên ghi chú tuần này sẽ ngắn. Nên ghi thật là tuần nghỉ lớp, cùng các việc bạn có làm như review kịch bản video hay góp ý slide.
2. **Rà User_Guide cho khớp slide**, phần của bạn: §2.3, §3.2, §4.3, §4.5.2 trong `report/User_Guide.md`.
3. **Kiểm tra góp ý slide đã tới Ngọc chưa.** Hôm nay Ngọc sửa slide theo góp ý của An và Hương. Góp ý của bạn soạn ở `W08/23120046/slide-review.md`, cần nằm trong PR `ngoc/chapter-tools`. Hiện repo không còn PR nào mở, nên bạn hỏi lại Ngọc đã nhận chưa.

**T7 21/11 – CN 22/11**

4. **Tự chạy được live demo ZAP trên EShop** theo kịch bản. Hôm nay Ngọc đang soạn kịch bản thuyết trình (`slides/Kich_ban_thuyet_trinh.md`), có cả phần ZAP của bạn. Khi Ngọc mở PR, bạn review phần ZAP của mình.
5. **CN 22/11: demo nội bộ (tập dượt lần 1).** Bấm giờ 15 phút, chấm bằng phiếu của lớp, chạy thử activity.

**Tuần sau (W10), để bạn chuẩn bị trước**

6. **T2 23/11 – T4 25/11:** bạn phụ trách dựng video.
   - Dựng video từng tool và video tổng quan, thuyết minh tiếng Anh, có timestamp, đăng YouTube.
   - Cắt bản `Demo_Screencast.mp4` dài 5–8 phút, không quá 100 MB.
   - Lập `demo/Demo_Videos.md`: danh sách video kèm timestamp.
   - Dùng clip AI bản chậm Ngọc gửi hôm nay.
   - Kịch bản `demo/video-script.md` vẫn chờ An và Ngọc duyệt lời đọc phần của họ.
7. **T4 25/11:** chạy thử activity với 2–3 bạn ngoài nhóm, xuất mp4 cho Ngọc đóng gói. Ngày 26/11 Ngọc đẩy lên Moodle.
8. **Trình bày thử với GVTH:** nhóm book lịch T2 23/11 – T3 24/11, ngày thử do GVTH xếp. Không trình bày thử sẽ bị trừ 4/10 điểm.

**Lưu ý về repo:** bản local đang ở nhánh `huong/w08`, nhánh này đã merge vào `main`. Tuần này cần pull `main` rồi tạo nhánh mới, ví dụ `huong/w09`.

Bạn có muốn mình soạn luôn ghi chú W09, prompt log và PDF trên nhánh `huong/w09` để kịp hạn tối nay không?
```

- **Used in:** not used (answer in chat)

---

## Prompt002 – Claude Code (claude-opus-5-5)

- **Prompt sent:** 15:16 20/11/2026
- **Output received:** 15:18 20/11/2026 (UNFINISHED – run the skill again after this turn to complete)
- **Feature / step:** W09 – User_Guide review, weekly note
- **Purpose:** Làm các việc tới hạn hôm nay: rà User_Guide (§2.3, §3.2, §4.3, §4.5.2) cho khớp slide, ghi chú tuần W09 và prompt log
- **Prompt (verbatim):**

```text
hoàn thiện các việc cần thiết cho tới hôm nay, sau đó cập nhật tình hình cho tôi, sau đó mới tính đến việc của ngày thứ 7 và chủ nhật
```

- **AI output (verbatim):**

```text
Bash Update main and create the W09 branch; read conventions
Bash List User_Guide headings and slide files
Bash Locate the ZAP and A01 slides in the deck
Đang rà các mục User_Guide của bạn (§2.3, §3.2, §4.3, §4.5.2) so với chương ZAP và A01 trên slide.
Bash Read the ZAP and A01 slides (English text)
Bash Read User_Guide §2.3 and §3.2
Bash Read Hương's W08 slide review
Bash Check whether the slide review reached Ngọc's PR
Góp ý slide của bạn đã gửi lên PR #27 (đã merge) nên không cần làm lại. Giờ đọc §4.3 và §4.5.2 của User_Guide.
Bash Read User_Guide §4.3 and §4.5.2
Bash Verify script usage, admin route lines and scan dates
Bash Check output files and the Semgrep Windows note
Bash Fix Hương's User_Guide sections and push
Đã sửa User_Guide và push lên nhánh `huong/w09`. Giờ soạn ghi chú tuần W09 và prompt log.
Bash Read the W08 note and prompt log format
Bash Check the prompt extractor options
Bash List this week's seminar prompts
```

- **Used in:** `report/User_Guide.md` §2.3, §3.2, §4.3, §4.5.2 (commit e292950); `admin/weekly/W09/23120046.md`, `23120046/user-guide-review.md`, file này

---
