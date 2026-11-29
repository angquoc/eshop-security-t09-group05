# scripts/tests/ — `semgrep --test` cho custom Semgrep rule

Kiểm thử 5 rule trong `../semgrep_eshop_rules.yaml` trên một bộ **ca mẫu có nhãn**
bằng chính `semgrep --test` (dùng cho clip demo `an_a05`, minh hoạ "Data-driven" ở phía SAST).

## File
- `eshop_rules.test.js` — ca cho SQLi template string, lộ `err.message`, callback bỏ qua `err`
  và vòng lặp ghi từng dòng không có transaction.
- `eshop_xss.test.jsx` — ca cho `dangerouslySetInnerHTML`.
- Nhãn: `// ruleid: <rule>` = dòng **ngay dưới** PHẢI bị bắt; `// ok: <rule>` = KHÔNG được bắt.
- `test_output.txt` — kết quả lần chạy thật: cả hai file **✓ All tests passed**.

## Chạy (từ thư mục gốc repo, mỗi lần một file)
```bash
semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_rules.test.js
semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_xss.test.jsx
#  -> mỗi lệnh in "x/x: ✓ All tests passed"
```

## Lưu ý về bug của `semgrep --test` (và cách tránh)
`semgrep --test` **crash** (`IndexError: tuple index out of range` trong
`semgrep/test.py` hàm `relatively_eq`) khi `--config` là **một file YAML** còn
target là **một thư mục** — lúc đó Semgrep tính `config.relative_to(config)` ra
rỗng rồi index `rel2[-1]` trên tuple rỗng. Nó cũng **không cho nhiều target** trong
một lệnh. Cả hai tránh được bằng cách **chạy mỗi lần một file** (khi target là một
file, Semgrep trả thẳng cặp config↔target, không gọi `relatively_eq`). Lỗi này có ở
cả bản pip 1.182.1 lẫn Docker 1.180.0 → luôn chạy `--test` **mỗi lần một file** như trên.
