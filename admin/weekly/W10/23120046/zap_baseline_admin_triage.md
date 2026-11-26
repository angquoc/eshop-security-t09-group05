# ZAP baseline scan trang admin EShop: triage

Người thực hiện: Hồ Thùy Hương (23120046), có Claude Code hỗ trợ chạy lệnh. Ngày chạy: 27/11/2026 (giờ VN; report ZAP ghi giờ UTC 26/11 18:01). ZAP 2.17.0.
Bổ sung cho `admin/weekly/W04/23120046/zap_triage.md` (web shop `:5173` và API `:3000`), lần đó chưa quét trang admin.

## 1. Cách chạy

- EShop local: database vừa reseed (`node database.js`), backend `:3000`, trang admin `:5174` (`npm run dev`, bản còn lỗi, chưa áp `fix_a01.patch`).
- Lệnh:

```bash
docker run --rm --shm-size=2g --network host -v "$PWD":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t http://localhost:5174 -j --ajax-spider -z "-config ajaxSpider.browserId=chrome-headless" -I \
  -r zap_baseline_admin.html -J zap_baseline_admin.json -w zap_baseline_admin.md
```

- Khác với lệnh quét web shop: Thêm `--ajax-spider` và Chrome. Với `-j` mặc định (Client spider, Firefox), ZAP báo lỗi Selenium khi mở `http://localhost:5174` rồi treo; dùng AJAX spider với Firefox thì Firefox không kết nối được qua proxy của ZAP (`nssFailure2`). Chrome chạy được.
- ZAP ghi xong ba report nhưng không thoát, nên không có log console (`Total of N URLs`). Plan ZAP tự sinh: `zap_baseline_admin_plan.yaml`.

## 2. Kết quả

- 18 endpoint, đều ở `:5174`: Trang chính, file JS của Vite (`/@vite/client`, `/src/main.jsx`, `node_modules/.vite/deps/...`), `favicon.svg`, `robots.txt`, `sitemap.xml`.
- 14 loại cảnh báo: High 0, Medium 2, Low 6, Informational 6.
- **0/5 lỗi phân quyền.** Chưa đăng nhập nên trang admin chỉ hiện form đăng nhập; app chỉ gọi API sau khi có token (`frontend-admin/src/App.jsx:35`), nên ZAP không gọi API admin nào.

## 3. Triage

| Cảnh báo | Mức | Nhãn | Căn cứ |
| --- | --- | --- | --- |
| Content Security Policy (CSP) Header Not Set | Medium | Thật | `curl -I http://localhost:5174/` không có `Content-Security-Policy` |
| Missing Anti-clickjacking Header | Medium | Thật | Không có `X-Frame-Options` hay CSP `frame-ancestors` |
| Cross-Origin-Embedder/Opener/Resource-Policy Header Missing | Low | Thật | Không có ba header này |
| Permissions Policy Header Not Set | Low | Thật | Không có `Permissions-Policy` |
| X-Content-Type-Options Header Missing | Low | Thật | Không có `X-Content-Type-Options` |
| Timestamp Disclosure - Unix | Low | Báo nhầm | Số `2080374784` trong `react-dom_client.js` của thư viện, không phải thời gian |
| Information Disclosure - Sensitive Information in URL | Informational | Báo nhầm | `?token=` là token WebSocket hot-reload của Vite, không phải token đăng nhập |
| Information Disclosure - Suspicious Comments | Informational | Báo nhầm | Comment trong `@react-refresh` và `axios.js` của thư viện |
| Modern Web Application, Non-Storable Content, Storable and Cacheable Content, Storable but Non-Cacheable Content | Informational | Thông tin | Chỉ mô tả app và cache, không phải lỗi |

- Các header thiếu là của **Vite dev server**; bản build thật phụ thuộc server triển khai. Thuộc A02 (nhóm T09 kia).
- Ba báo nhầm trùng ba báo nhầm ở web shop. Gộp với hai lần quét trước: **6 trên 30 loại cảnh báo là báo nhầm** (web 3/10, API 0/6, admin 3/14).
