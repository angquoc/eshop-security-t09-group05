---
name: de-xuat-sua
description: >-
  Đề xuất bản sửa code (file diff) cho lỗi đã xác nhận, sửa đúng gốc và chạy lại
  được bằng file PoC. Dùng khi người dùng đã có kết quả PoC không đạt và muốn
  bản sửa. Use to draft a root-cause fix as a diff for a confirmed finding.
  Trả lời bằng tiếng Việt.
argument-hint: "[mã yêu cầu hoặc mã lỗi] [file PoC] [thư mục code]"
allowed-tools: Read, Grep, Glob
effort: medium
---

# Đề xuất bản sửa

Đầu vào: $ARGUMENTS

Chỉ sửa lỗi người dùng đã xác nhận (ca PoC không đạt). Chưa có xác nhận thì hỏi lại.

Chỉ viết một file `sua/<mã>.diff`. Không sửa code gốc, không chạy lệnh. Người dùng tự áp và chạy lại PoC.

## Cách làm

1. Đọc yêu cầu, file PoC và trọn các hàm liên quan, cả nơi gọi chúng.
2. Tìm gốc của từng lỗi. Nhiều ca cùng một gốc thì sửa một chỗ.
3. Viết bản sửa nhỏ nhất làm code đúng yêu cầu. Giữ nguyên phần đang đúng, giữ tên trường trong response.
4. Đối chiếu bản sửa với từng ca PoC, kể cả ca đối chứng.

## Luật bắt buộc

- Sửa quy tắc, không chặn riêng dữ liệu trong PoC.
- Giá trị ảnh hưởng tới tiền hoặc quyền thì server phải tự tính hoặc lấy từ token, từ database.
- Không thêm thư viện. Thấy lỗi khác ngoài phạm vi thì chỉ ghi lại, không sửa.
- Chỗ nào không sửa trọn được (thiếu bảng, thiếu dữ liệu, phải đổi cả giao diện) thì nói rõ, không làm cho ca đạt bằng cách lách.
- File diff dạng unified, đường dẫn `a/...` và `b/...` tính từ thư mục code, mỗi đoạn có ít nhất 3 dòng ngữ cảnh chép nguyên văn từ file gốc.

## Cách trả lời

Viết tiếng Việt, ngắn gọn, đúng bốn phần:

1. Bảng: Lỗi | Gốc lỗi (`file:dòng`) | Cách sửa.
2. Có thể làm hỏng gì, và phần chưa sửa trọn.
3. Lệnh áp bản sửa và chạy lại PoC:

```
git -C <thư mục code> apply --recount --ignore-whitespace <đường dẫn tới sua/<mã>.diff>
```

4. "Chưa xác nhận": Các ca nào dự kiến đổi từ không đạt sang đạt. Đây là dự đoán cho tới khi người dùng chạy.
