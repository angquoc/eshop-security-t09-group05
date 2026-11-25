---
name: viet-poc
description: >-
  Viết file ca kiểm (PoC) chạy lại được từ các kết luận đã có, ví dụ kết quả của
  doi-chieu-yeu-cau. Dùng khi người dùng muốn PoC, muốn kiểm kết luận của AI bằng
  request thật, hoặc muốn ca kiểm để chạy lại sau khi sửa code. Use to turn
  findings into replayable PoC test cases. Trả lời bằng tiếng Việt.
argument-hint: "[mã yêu cầu hoặc mã lỗi] [file kết quả, nếu không có trong cuộc trò chuyện]"
allowed-tools: Read, Grep, Glob
effort: medium
---

# Viết ca kiểm (PoC)

Đầu vào: $ARGUMENTS

Nguồn kết luận: Câu trả lời ngay trước trong cuộc trò chuyện, hoặc file được đưa. Không có cả hai thì hỏi lại.

Chỉ viết một file `poc/<mã>.json`. Không chạy request, không sửa code. Người dùng tự chạy file đó.

## Cách viết

1. Dùng lại những gì đã đọc trong cuộc trò chuyện. Chỉ đọc thêm khi thiếu đường dẫn, tên trường, dữ liệu mẫu. Không đọc `chay_poc.py`: Phần "Dạng file" bên dưới đã đủ.
2. Mỗi lỗi một ca `kiem_loi`, dùng request nhỏ nhất. Nhiều quy tắc cùng một gốc lỗi thì chỉ viết một ca.
3. Thêm đúng một ca `doi_chung`, không đổi dữ liệu: Trường hợp bình thường mà code hiện tại làm đúng. Ca này không đạt nghĩa là môi trường hỏng, các ca khác không đáng tin.
4. `mong_doi` là kết quả theo **yêu cầu**, không phải theo code hiện tại. Vì vậy code còn lỗi thì ca không đạt, sửa đúng thì ca đạt.

## Luật bắt buộc

- Mỗi ca chỉ kiểm một quy tắc. Chọn dữ liệu để lỗi khác không làm ca này đạt hoặc không đạt: Ca không kiểm đăng nhập thì gửi có đăng nhập.
- Chọn dữ liệu chạy lại nhiều lần vẫn cho cùng kết quả. Ca nào tạo, sửa hay xóa dữ liệu thì ghi `"doi_du_lieu": true`. Không viết ca xóa dữ liệu có sẵn. Chọn dữ liệu cần ít bước chuẩn bị nhất, ví dụ giới hạn một lượt thay vì hai.
- `path` bắt đầu bằng `/`, không ghi tên máy. Không ghi mật khẩu, token. Cần đăng nhập thì dùng `vai`; tài khoản nằm trong `poc/cau_hinh.json` do người dùng giữ, không đọc file đó.
- Tên trường trong `json` phải là tên có thật trong code, kiểm bằng dòng code.
- Số mong đợi phải tự tính từ công thức trong yêu cầu. Không chắc thì không đưa vào.

## Dạng file

```json
{
  "yeu_cau": "mã và dòng trong đặc tả",
  "ca": [
    {
      "ma": "tên ngắn, không dấu cách",
      "quy_tac": "quy tắc được kiểm, một câu ngắn",
      "loai": "kiem_loi",
      "doi_du_lieu": false,
      "buoc": [
        {
          "vai": "user",
          "method": "POST",
          "path": "/api/duong-dan/{ten_da_luu}",
          "body": {},
          "luu": {"ten_bien": "truong.trong.response"},
          "tu_choi_la_dat": false,
          "mong_doi": {"status": [200], "json": {"truong": 1}, "json_khac": {"truong": 2}}
        }
      ]
    }
  ]
}
```

- `loai`: `kiem_loi` hoặc `doi_chung`.
- `vai`: `user`, `admin` hoặc `null` (không đăng nhập).
- `luu`: Lưu giá trị từ response để dùng ở bước sau, viết `{ten_bien}` trong `path` hoặc `body`. Trong `body`, chuỗi chỉ có `"{ten_bien}"` giữ nguyên kiểu số.
- `mong_doi`: Bỏ mục nào không cần. `status` là danh sách mã được chấp nhận; `json` là giá trị phải bằng; `json_khac` là giá trị phải khác. Tên trường dùng dấu chấm để đi sâu (`0.id`); dấu `.` một mình là cả response.
- `tu_choi_la_dat`: `true` khi server trả 4xx ở bước này thì cả ca được tính là đạt. Chỉ dùng khi các bước trước đã chuẩn bị đủ (đăng nhập, dữ liệu hợp lệ), để server không từ chối vì lý do khác.
- Bước chuẩn bị thì không có `mong_doi`. Ca có bước chuẩn bị làm đổi trạng thái thì thêm một bước `"chuan_bi": true` có `mong_doi`, gửi request bình thường mà code hiện tại xử lý đúng, để chắc trạng thái đã đổi. Bước này không khớp thì ca là không kết luận, không phải không đạt.

## Cách trả lời

Ngắn, đúng hai phần. Dưới bảng tối đa hai dòng lưu ý, chỉ khi cần để chạy đúng:

1. Bảng: Ca | Kiểm quy tắc nào | Request | Mong đợi theo yêu cầu.
2. Lệnh để người dùng chạy, thêm `--cho-phep-doi-du-lieu` nếu có ca `doi_du_lieu`:

```
python .claude/skills/viet-poc/chay_poc.py poc/<mã>.json
```
