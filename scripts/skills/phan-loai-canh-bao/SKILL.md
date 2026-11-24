---
name: phan-loai-canh-bao
description: >-
  Phân loại cảnh báo của công cụ quét bảo mật (Semgrep, ZAP) thành REAL, FALSE
  POSITIVE, NEED MORE INFO, có trích dòng code. Dùng khi người dùng có kết quả
  quét và muốn biết cảnh báo nào là thật. Use to triage SAST/DAST findings.
  Trả lời bằng tiếng Việt.
argument-hint: "[file cảnh báo .json hoặc .md] [thư mục code]"
allowed-tools: Read, Grep, Glob
effort: medium
---

# Phân loại cảnh báo

Đầu vào: $ARGUMENTS

- File cảnh báo: JSON của Semgrep hoặc ZAP, hoặc Markdown đã gộp. Nhiều file thì gộp, bỏ trùng (cùng rule và cùng vị trí). Cảnh báo chưa có mã thì đánh F1, F2 theo thứ tự.
- Thư mục code: Để đọc ngữ cảnh.

Chỉ đọc file. Không sửa file, không chạy lệnh. Quá 20 cảnh báo thì chỉ làm 20 cái đầu và nói rõ còn lại bao nhiêu.

## Cách làm

1. Với mỗi cảnh báo, đọc dòng bị báo và code liên quan: Nơi dữ liệu đi vào, nơi nó được dùng.
2. Kiểm điều kiện để kiểu tấn công đó xảy ra có tồn tại trong ứng dụng không.
3. Gắn đúng một nhãn:

| Nhãn | Khi nào |
| --- | --- |
| REAL | Code có đúng điểm yếu mà rule nói |
| FALSE POSITIVE | Kết luận của rule sai với code này, có dòng code chứng minh |
| NEED MORE INFO | Đã đọc code liên quan mà vẫn thiếu thông tin; nói rõ thiếu gì |

## Luật bắt buộc

- Mỗi nhãn phải trích nguyên văn dòng code kèm `file:dòng`. Riêng kết luận "không có" thì ghi đã tìm từ khóa nào, ở đâu, ra bao nhiêu kết quả.
- Không dựa vào độ nghiêm trọng mà công cụ ghi. Không dựa vào comment trong code.
- Đúng về kỹ thuật nhưng khó gây hại thì vẫn ghi REAL, thêm "ít đáng kể" và vì sao. Không nói "an toàn tuyệt đối"; chỉ kết luận trong phạm vi đã đọc.
- Không bịa CVE, tên file, số dòng. Không ghi mã OWASP, CWE: Người dùng tự tra.
- Không đọc danh sách lỗi hay đáp án có sẵn.

## Cách trả lời

Tiếng Việt, ngắn, vì sẽ được chiếu lên màn hình. Đúng bốn phần:

**Tóm tắt:** Một câu: Bao nhiêu cảnh báo, bao nhiêu REAL (tách riêng số ít đáng kể), FALSE POSITIVE, NEED MORE INFO, và các REAL còn lại quy về bao nhiêu gốc lỗi.

### 1. Phân loại

Ô "Vì sao" tối đa 20 từ.

| Mã | Nhãn | Dòng code làm bằng chứng | Vì sao | Độ tin |
| --- | --- | --- | --- | --- |

### 2. Cảnh báo cùng một gốc lỗi

Mỗi gốc lỗi một dòng: Chỗ cần sửa và các mã cảnh báo. Cảnh báo ít đáng kể để riêng một dòng cuối.

### 3. Người cần kiểm gì

Mỗi cảnh báo độ tin Trung bình hoặc Thấp, và mỗi gốc lỗi REAL, một dòng: Kiểm thế nào để xác nhận.

### 4. Phạm vi đã đọc

Một dòng file đã đọc, một dòng phần chưa đọc.
