# ZAP baseline scan trên EShop — triage theo phạm vi A01

Người thực hiện: Hồ Thùy Hương (23120046). Ngày chạy: 16/10/2026 (giờ VN; báo cáo ZAP ghi giờ UTC 15/10 19:19).
Phạm vi của mình: **A01 Broken Access Control**, gồm STT 1–5 trong `docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md`.

## 1. Môi trường & cách chạy

- EShop chạy local: backend `:3000` (`node server.js`), web `:5173`, admin `:5174` (`npm run dev`). Vite cần Node ≥ 20, máy có Node 18 nên frontend chạy bằng Node 22.
- ZAP: Docker image `ghcr.io/zaproxy/zaproxy:stable`, **ZAP 2.17.0**, chạy `zap-baseline.py` (spider + passive scan, **không** tấn công chủ động, **không** đăng nhập).

```bash
# Web (SPA nên bật AJAX spider: -j)
docker run --rm --network host -v "$PWD":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t http://localhost:5173 -j -I \
  -r zap_baseline_web.html -J zap_baseline_web.json -w zap_baseline_web.md

# Backend API
docker run --rm --network host -v "$PWD":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t http://localhost:3000/api/products -I \
  -r zap_baseline_api.html -J zap_baseline_api.json -w zap_baseline_api.md
```

`-I`: không fail khi có WARN. `zap_baseline_api_plan.yaml` là automation plan ZAP sinh ra cho lần chạy API.

## 2. Kết quả tổng

| Lần quét | URL tìm thấy | WARN | FAIL | PASS | Mức cao nhất |
| --- | --- | --- | --- | --- | --- |
| Web `:5173` | 45 | 9 | 0 | 58 | Medium (CSP, anti-clickjacking) |
| API `:3000` | 6 | 6 | 0 | 61 | Medium (CORS, CSP) |

Output: `zap_baseline_{web,api}.{html,json,md,txt}`. Ảnh: `03_zap_report_web.png`, `04_zap_report_api.png`.

## 3. Triage phạm vi A01 (STT 1–5)

| STT | Lỗi | Vị trí (đã đối chiếu code) | ZAP baseline | Kết luận |
| --- | --- | --- | --- | --- |
| 1 | BFLA: API admin chỉ kiểm token, không kiểm `role` | `server.js:100-110` | Không báo | **False negative** |
| 2 | BFLA: thêm/sửa/xóa sản phẩm không cần xác thực | `server.js:167,179,191` | Không báo | **False negative** |
| 3 | BOLA: `GET /api/orders/:id` không cần đăng nhập, không kiểm chủ sở hữu | `server.js:344-349` | Không báo | **False negative** |
| 4 | BOPLA: `PUT /api/users/me` nhận `role` từ body | `server.js:118-129` | Không báo | **False negative** |
| 5 | BOPLA: login và `/api/users/me` trả cả `password` | `server.js:52,112-115` | Không báo | **False negative** |

**ZAP baseline bắt được 0/5.** Không có false positive nào thuộc A01.

Vì sao bỏ sót (đã thấy trong output):
- Spider API chỉ đi tới 6 URL: `/`, `/api`, `/api/products`, `robots.txt`, `sitemap.xml`. Không có endpoint `/api/admin/*`, `/api/orders/:id`, `/api/users/me` nào trong danh sách. Backend không có trang HTML liên kết tới các route này, cũng không có file OpenAPI để ZAP nạp.
- Baseline chỉ quét **thụ động** trên response nhận được và không đăng nhập. Lỗi phân quyền chỉ lộ ra khi **so hai request** (token user vs token admin, đổi `id`, thêm trường `role`), nên passive scan về nguyên tắc không phát hiện được.

Hướng xử lý (17–18/10 theo Roadmap): đăng nhập bằng `test@eshop.com`, lấy JWT, dùng **ZAP Manual Request / Requester** (hoặc Burp Repeater) để: gọi API admin bằng token user (STT 1), gọi CRUD sản phẩm không token (STT 2), đổi `id` đơn hàng (STT 3), gửi `{"role":"admin"}` khi sửa hồ sơ (STT 4), soi field `password` trong response (STT 5).

## 4. Cảnh báo ngoài phạm vi A01 (ghi lại cho nhóm)

| Cảnh báo ZAP | Mức | Nơi | Kiểm chứng | Phân loại |
| --- | --- | --- | --- | --- |
| Cross-Domain Misconfiguration [10098] | Medium | API | `curl -I` thấy `Access-Control-Allow-Origin: *` | **True positive**, khớp STT 13 (CORS, A02) |
| X-Powered-By leak [10037] | Low | API | `X-Powered-By: Express` | **True positive**, thuộc STT 14 (security headers, A02) |
| X-Content-Type-Options / Permissions-Policy thiếu [10021, 10063] | Low | API + web | Không có header tương ứng | **True positive**, thuộc STT 14 |
| CSP: Failure to Define Directive [10055] | Medium | API | Chỉ xuất hiện trên trang 404 mặc định của Express (`default-src 'none'`) | Đúng về kỹ thuật, ảnh hưởng thấp (response JSON) |
| CSP Header Not Set, Anti-clickjacking, CORP [10038, 10020, 90004] | Medium/Low | web | Response từ Vite dev server | Đúng trên môi trường dev; bản build production phụ thuộc web server triển khai, **chưa xác nhận** |
| Sensitive Information in URL [10024] | Info | web | `/?token=...` là token WebSocket HMR của Vite | **False positive** (artefact dev server) |
| Suspicious Comments [10027], Timestamp Disclosure [10096] | Info/Low | web | Nằm trong `node_modules` (react-refresh, axios, react-dom) | **False positive** (code thư viện) |
| Storable/Cacheable Content [10049] | Info | cả hai | Thông tin cache | Không phải lỗ hổng |

## 5. Nhận xét nhanh

- Baseline scan hợp để bắt **cấu hình** (header, CORS) — tức A02 — nhưng **mù với A01**. Đây là ví dụ rõ cho mục *Failure Modes*: DAST không xác thực + không có API spec thì không thấy endpoint, nên không thể báo lỗi phân quyền.
- 3/16 cảnh báo (web 10 + API 6) là false positive do chạy trên dev server (HMR token, comment trong thư viện). Có thể dùng làm thẻ cho Activity Worksheet (False-Positive Triage).
