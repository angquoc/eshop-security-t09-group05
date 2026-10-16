# Quy tắc làm việc chung — Group05

> Repo lập ở **tuần 4 thực hành**, gom lại phần việc cá nhân đã làm từ các tuần trước.
> **Mỗi người tự commit phần của mình** bằng tài khoản GitHub của chính mình.
> **Không** commit hộ tên người khác, **không** backdate.

## Nhánh (branch)

- `main`: Luôn ở trạng thái chạy được / nộp được.
- Mỗi người làm trên nhánh riêng theo mảng:
  - `an/injection`, `an/semgrep`
  - `huong/access-control`, `huong/zap`
  - `ngoc/design`, `ngoc/ai`, `ngoc/report`
- Xong một phần → tạo **Pull Request** vào `main` → một người khác xem rồi **merge**.

**Ngoại lệ — commit thẳng lên `main`:** Việc **điều phối** của coordinator (Ánh Ngọc): Sắp xếp thư mục, README/CONTRIBUTING, phân công, roadmap, file tổng hợp weekly trong `admin/`.
**Luôn đi qua nhánh + PR:** Mọi việc trong phân công (lỗ hổng, công cụ, PoC, rule Semgrep, prompt AI, báo cáo, slide, demo, activity) — kể cả phần của coordinator.

## Thông điệp commit (commit message)

Viết **bằng tiếng Anh**. Dạng: `[<mã OWASP hoặc khu vực>] <short description>`, ví dụ:
- `[A05] add SQLi PoC on product search`
- `[semgrep] add custom rule for SQL string concatenation`
- `[report] write DAST theory section`
- `[admin] add weekly report week 4`

## Nhịp commit

- Mỗi người **commit nhiều lần nhỏ** thay vì một cục lớn, để weekly report có dữ liệu rõ ràng.
- Trước khi push: `git pull --rebase origin main` để tránh xung đột.

## Các bước cho mỗi người (git CLI)

```bash
git clone <URL-repo>
cd <repo>
git checkout -b ngoc/design        # nhánh của mình
# ... copy/sửa file của mình ...
git add .
git commit -m "[A06] analyze coupon business-logic flaws"
git push -u origin ngoc/design
# rồi mở Pull Request trên GitHub
```