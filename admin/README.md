# admin/ — Quy ước nộp của từng thành viên

Mỗi thành viên **tự tạo & commit file của mình** (tài khoản GitHub riêng). Coordinator (Ánh Ngọc) **gộp** lại thành báo cáo chung. Dùng **MSSV** làm tiền tố để khỏi trùng và dễ sắp xếp. **Log tách theo từng tuần** để không lặp/phình khi nộp.

## Mỗi tuần, mỗi người bỏ vào `admin/weekly/W<ID>/`

```
admin/weekly/W04/23120017.md              ← ghi chú tuần (tóm tắt)
admin/weekly/W04/23120017_prompt_log.md   ← log AI CỦA RIÊNG tuần 04
admin/weekly/W04/23120017/                ← screenshot/output (nếu có)
```

**1. Ghi chú tuần** `<MSSV>.md` — 3 mục:
- **AI usage:** Dùng tool AI gì, AI làm gì cho mình, mình kiểm chứng ra sao → để gộp vào `AI_Usage_Declaration.md`.
- **Công việc đã làm:** Liệt kê việc + commit/file của mình trong tuần.
- **Minh chứng:** Trỏ tới ảnh trong `admin/weekly/W<ID>/<MSSV>/`.

**2. Log AI theo tuần** `<MSSV>_prompt_log.md` — chỉ chứa log **của tuần đó** (không gộp các tuần). Mỗi người tự xuất/copy log AI của mình **theo cách công cụ mình đang dùng**. Đây là file đính kèm cho thầy/AI quét — coordinator **không cần đọc hết**, chỉ đọc mục tóm tắt trong `<MSSV>.md`.

> WeekID theo tuần thực hành. Tuần 12–16/10 là **W04**.

## File dùng chung — chỉ coordinator gộp (đừng sửa song song)

- `admin/weekly/W<ID>/AI_Usage_Declaration.md` — gộp từ mục "AI usage" của các ghi chú cá nhân.
- `admin/weekly/W<ID>/Weekly_Report_W<ID>.md` — gộp từ mục "Công việc" + "Minh chứng".
- `admin/weekly/W<ID>/Git_Commit_Log_Total.md` — sinh tự động từ `git log` sau khi cả 3 đã commit.
- `admin/Phan_cong.md`, `admin/Roadmap_15-23.md` — kế hoạch chung (đứng ở `admin/` gốc).

> Cả gói nộp tuần nằm gọn trong `admin/weekly/W<ID>/` → lúc nộp chỉ cần nén đúng thư mục đó thành `Group05-<số tuần>.zip` (vd `Group05-06.zip`, không có chữ W).

## Gói nộp seminar (GV Lâm Quang Vũ): `admin/seminar/<đợt>/`

Khác weekly: Mỗi đợt seminar (`Lan2/` hạn 00h 24/10, `Final/` Tuần 12) là **bản tổng hợp từ đầu dự án tới lúc nộp**. AI declaration gộp mọi `weekly/W*/`, git log lấy toàn bộ lịch sử, kèm Seminar contribution (xlsx). Slide/báo cáo/demo/scripts vẫn ở thư mục riêng của chúng. Chi tiết: `admin/seminar/README.md`; trạng thái: `admin/seminar/<đợt>/Checklist.md`.

## Quy trình gọn mỗi tuần
1. Mỗi người: Làm việc → commit (message tiếng Anh) → bỏ `weekly/W<ID>/<MSSV>.md` + `<MSSV>_prompt_log.md`.
2. Coordinator: Gộp → `AI_Usage_Declaration` + `Weekly_Report`; sinh `Git_Commit_Log_Total`; xuất PDF; đóng gói `Group05-<số tuần>.zip` (vd `Group05-06.zip`, không có chữ W); nộp form.
