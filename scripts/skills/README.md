# scripts/skills/: Skill của Claude Code đóng từ prompt của nhóm

Bốn skill đóng từ các prompt trong `scripts/ai_prompt_template.md`. Skill không nhắc tới EShop nên dùng được cho ứng dụng khác có đặc tả viết thành từng yêu cầu. Trả lời bằng tiếng Việt.

| Skill | Từ prompt | Vào | Ra |
| --- | --- | --- | --- |
| `/phan-loai-canh-bao` | A | File cảnh báo của Semgrep hoặc ZAP, thư mục code | Nhãn REAL, FALSE POSITIVE, NEED MORE INFO kèm dòng code |
| `/doi-chieu-yeu-cau` | D | Mã yêu cầu, file đặc tả, thư mục code | Quy tắc nào code làm sai, dòng code, request để kiểm. Không đưa mã yêu cầu thì lọc yêu cầu nên kiểm trước |
| `/viet-poc` | B | Kết quả của `/doi-chieu-yeu-cau` | File ca kiểm `poc/<mã>.json`, chạy bằng `chay_poc.py` |
| `/de-xuat-sua` | C | Ca PoC không đạt | File `sua/<mã>.diff` |

AI chỉ đọc code, viết file ca kiểm và file diff. Người chạy PoC, áp bản sửa và kết luận.

## Cài

Chép bốn folder skill vào `.claude/skills/` của folder làm việc, mở folder đó bằng Claude Code. Khi cần đánh giá AI có tự tìm ra lỗi không thì folder làm việc chỉ để code và đặc tả, không để danh sách lỗi.

## Chạy

```text
/doi-chieu-yeu-cau FR-09 eshop/README.md eshop/backend
/viet-poc FR-09
```

`poc/cau_hinh.json` do người dùng viết (địa chỉ localhost, đường dẫn đăng nhập, tài khoản thử), skill không đọc file này:

```json
{
  "dia_chi": "http://localhost:3000",
  "dang_nhap": {"path": "/api/login", "truong_token": "token"},
  "tai_khoan": {"user": {"email": "...", "password": "..."}, "admin": {"email": "...", "password": "..."}}
}
```

```bash
python .claude/skills/viet-poc/chay_poc.py poc/FR-09.json --cho-phep-doi-du-lieu
```

- Cần Python 3, chỉ dùng thư viện chuẩn. Chỉ chạy trên localhost.
- KHÔNG ĐẠT nghĩa là code lệch yêu cầu. Ca đối chứng không đạt thì kết quả chưa đáng tin.
- Record & Playback: Chạy lại đúng file đó sau khi sửa code. Data-driven: Thêm một mục trong `ca` là thêm một ca. Checkpoint: `mong_doi` của từng bước.
