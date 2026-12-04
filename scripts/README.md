# scripts/ — Mã & cấu hình

- **Custom Semgrep rules** (`.yaml`) — luật tự viết bắt lỗ hổng EShop.
  - [`semgrep_eshop_rules.yaml`](semgrep_eshop_rules.yaml) — 5 rule A05/A10: SQLi template string, `dangerouslySetInnerHTML`, lộ `err.message` (W05, bắt 20 finding; kết quả: `admin/weekly/W05/23120017/semgrep_custom_rules*`); callback bỏ qua `err` (#61, 18 chỗ) và vòng lặp ghi từng dòng không có transaction (#60, `server.js:213`) thêm ở W11. `p/owasp-top-ten` bắt 0 lỗi trong phạm vi A05/A10; 5 rule bắt đủ 7 lỗi, tổng 39 finding. Test: [`tests/`](tests/).
- **PoC scripts** — tái hiện SQLi, XSS... (curl/python).
  - [`poc_injection.py`](poc_injection.py) — PoC A05 Injection: SQLi (#23/#59) + stored XSS (#25) trên `http://localhost:3000`. Data-driven (danh sách `CASES`) + checkpoint (exit code ≠ 0 nếu có ca hỏng). Chỉ dùng thư viện chuẩn.
  - [`poc_fix_comparison.md`](poc_fix_comparison.md) — bằng chứng lần chạy thật + so **fix AI vs fix thật** (đã kiểm chứng parameterized query neutralize payload).
- **Prompt template AI** — dùng chung, nhận JSON/SARIF của Semgrep/ZAP để triage + sinh PoC/fix.

> Chỉ chạy PoC trên bản EShop chạy localhost của mình (SUT của môn).
