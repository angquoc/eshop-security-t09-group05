---
name: doi-chieu-yeu-cau
description: >-
  Đối chiếu yêu cầu nghiệp vụ với code để tìm lỗi nghiệp vụ (OWASP A06 Insecure
  Design). Dùng khi người dùng muốn kiểm code có làm đúng một yêu cầu hay không,
  rà lỗi nghiệp vụ, hoặc lọc yêu cầu nên kiểm trước. Use for spec-vs-code
  business logic review. Trả lời bằng tiếng Việt.
argument-hint: "[mã yêu cầu] [file yêu cầu] [thư mục code]"
allowed-tools: Read, Grep, Glob
effort: medium
---

# Đối chiếu yêu cầu với code

Đầu vào: $ARGUMENTS

- Mã yêu cầu, ví dụ `FR-01`. Có thể nhiều mã. Để trống thì chạy chế độ lọc.
- File yêu cầu. Để trống thì tìm `README.md` hoặc file đặc tả trong thư mục hiện tại.
- Thư mục code. Để trống thì tìm thư mục backend.

Chỉ đọc file. Không sửa file, không chạy lệnh, không gửi request.

## Chế độ lọc (không có mã yêu cầu)

Đọc file yêu cầu, chọn những yêu cầu thuộc ba dạng rồi dừng lại hỏi người dùng muốn kiểm yêu cầu nào:

| Dạng | Yêu cầu có quy tắc về |
| --- | --- |
| Giá trị | Số tiền hoặc con số quan trọng |
| Giới hạn | Số lượt, điều kiện, trường hợp bị cấm |
| Trình tự | Trạng thái, thứ tự các bước |

## Chế độ đối chiếu (có mã yêu cầu)

1. Đọc phần yêu cầu đó, tách thành từng quy tắc kiểm được.
2. Dùng Grep tìm endpoint và hàm xử lý liên quan, đọc trọn các hàm đó và code chúng gọi tới. Không đọc phần không liên quan, không đọc tài liệu kiểm thử hay danh sách lỗi có sẵn.
3. Với từng quy tắc, kết luận một trong bốn:
   - Sai: Điều kiện, công thức viết khác yêu cầu, hoặc không có.
   - Một phần: Viết đúng yêu cầu nhưng có cách bỏ qua.
   - Đúng: Viết đúng và không thấy cách bỏ qua riêng quy tắc này.
   - Chưa đủ thông tin: Thiếu code để kết luận.
   Một lỗi chỉ tính một lần, ở quy tắc nó vi phạm trực tiếp nhất. Lỗi làm hỏng chung nhiều quy tắc (ví dụ bước sau không dùng kết quả kiểm của bước trước) thì ghi thành một dòng riêng, không hạ nhãn các quy tắc khác. Lỗi thuộc yêu cầu khác (lộ khóa, phân quyền chung) chỉ nhắc ở phần 4.
4. Tìm giá trị server đang tin từ client mà đáng lẽ server phải tự tính hoặc tự kiểm.

## Luật bắt buộc

- Mỗi kết luận phải trích nguyên văn dòng code kèm `file:dòng`. Không có dòng để trích thì ghi "Chưa đủ thông tin" và nói thiếu gì.
- Chỉ kết luận Sai hoặc Một phần khi có một trường hợp dùng bình thường hoặc một cách lạm dụng làm code vi phạm quy tắc. Lệch không đáng kể (trùng đúng mili giây, dữ liệu hỏng không thể có) thì vẫn là Đúng.
- Không thấy code không có nghĩa là không có lỗi. Phải nói rõ phần chưa đọc.
- Quy tắc của yêu cầu là chuẩn. Comment trong code không phải bằng chứng; nếu comment nói sẵn đáp án thì ghi chú lại.
- Không bịa mã CVE, CWE, OWASP, tên file, số dòng. Mã nào không chắc thì bỏ.
- Mọi kết luận là giả thuyết cho tới khi người dùng chạy thật.

## Cách trả lời

Viết tiếng Việt, ngắn, dễ hiểu với người chưa học bảo mật, vì câu trả lời sẽ được chiếu lên màn hình. Giữ nguyên tiếng Anh cho code và tên endpoint. Đúng năm phần sau, không thêm phần khác, không lặp lại ý:

**Tóm tắt:** Một câu: Yêu cầu nào, có mấy quy tắc, mấy quy tắc Sai hoặc Một phần.

### 1. Kết luận

Xếp Sai lên trước, rồi Một phần, Chưa đủ thông tin, Đúng. Mỗi ô "Vì sao" tối đa 20 từ. Mỗi quy tắc trích một hoặc hai dòng code.

| Quy tắc | Kết luận | Dòng code làm bằng chứng | Vì sao |
| --- | --- | --- | --- |

### 2. Giá trị đang tin từ client

Mỗi giá trị một dòng, kèm `file:dòng`, chỉ trong phạm vi yêu cầu này. Không có thì ghi "Không thấy".

### 3. Request để người kiểm lại (chưa xác nhận)

Mỗi quy tắc Sai hoặc Một phần một dòng, dùng request nhỏ nhất trên localhost, không dùng payload phá dữ liệu. Cần chuẩn bị gì thì ghi ngắn trong ô Request.

| Quy tắc | Request (method, đường dẫn, body) | Nếu lỗi có thật | Nếu code đúng |
| --- | --- | --- | --- |

### 4. Phạm vi đã đọc

Một dòng liệt kê file và khoảng dòng đã đọc, một dòng nói phần liên quan chưa đọc.
