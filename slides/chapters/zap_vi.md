---
marp: true
theme: default
paginate: true
backgroundColor: "#ffffff"
color: "#000000"
style: |
  section { font-size: 28px; }
  h1, h2 { color: #000000; }
  table { font-size: 22px; }
  pre { font-size: 18px; }
---

<!--
Bản tiếng Việt của slides/chapters/zap.md (chương 3: OWASP ZAP). Mảng của Hương; Ngọc soạn ngày 12/11/2026 từ tài liệu của Hương, Hương duyệt. Khớp từng slide với bản EN; sửa bản nào thì sửa luôn bản kia.
Giữ nguyên tiếng Anh: Lệnh, code, tên file, tên tính năng ZAP (spider, passive scan, Automation Framework, requestor, Fuzzer), thuật ngữ (alert, checkpoint).
★ = slide dùng trên lớp.
-->

## ★ OWASP ZAP (DAST): Là gì và dùng khi nào

ZAP đứng **giữa client và app đang chạy** như một HTTP proxy: Tìm URL, kiểm response, gửi lại hoặc sửa request. ZAP không đọc mã nguồn.

| Dùng cho | Không thấy được |
| --- | --- |
| Response thật: header, cookie, CORS, trang lỗi | Route mà nó không đi tới (không đăng nhập, không có API spec) |
| Gửi lại request với nhiều danh tính (user, admin, không đăng nhập) | Lỗi phân quyền, trừ khi được đưa danh tính thứ hai và câu trả lời đúng |
| Test hồi quy trên app đang chạy | Bất cứ gì khi app không chạy |

Trên EShop: Baseline scan tìm ra **0** trong 5 lỗi phân quyền; plan Automation Framework có checkpoint tìm ra **đủ 5**.

<!-- Nguồn: User_Guide §1.3, §2.3, §3.2, §4.3, §4.5.2 -->

---

## ZAP: Bốn ý cần nắm trước

1. **Spider:** Tìm URL bằng cách đi theo link. App React một trang cần thêm **AJAX spider** (`-j`).
2. **Passive và active scan:** Passive chỉ kiểm response (chạy ở đâu cũng an toàn); active gửi payload tấn công.
3. **Alert:** Rule id, mức rủi ro (High, Medium, Low, Informational), CWE, URL bị ảnh hưởng, **evidence**. Luôn mở evidence ra xem.
4. **Plan Automation Framework:** File YAML gồm các job (request, script, report) để ZAP chạy không cần giao diện: Dạng lặp lại được của một bài test thủ công.

<!-- Nguồn: User_Guide §2.3, §3.2, §4.3 -->

---

## ZAP, bước 1: Cài đặt (Docker)

```bash
docker pull ghcr.io/zaproxy/zaproxy:stable                            # ~1.5 GB
docker run --rm ghcr.io/zaproxy/zaproxy:stable zap.sh -cmd -version   # -> 2.17.0
```

- Image đã có sẵn các add-on dùng sau này: Automation Framework, Requester, Fuzzer, Graal.js scripting.
- `--network host` cho container gọi được EShop ở `localhost`. Với Docker Desktop trên Windows hoặc macOS, dùng `host.docker.internal` nếu không gọi được `localhost`.
- Report ghi ra thư mục được gắn vào: `-v "$PWD":/zap/wrk:rw`.
- **Cho live demo:** Bản desktop (Java 17+), *Quick Start → Manual Explore*: Mọi request hiện trong tab **History**.

<!-- Nguồn: User_Guide §2.3 -->

---

## ZAP, bước 2: Baseline scan lần đầu

**Baseline scan** = spider + passive scan. Không gửi tấn công, không đăng nhập; khoảng một phút.

```bash
# Web shop (app React một trang, nên thêm AJAX spider: -j)
docker run --rm --network host -v "$PWD":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t http://localhost:5173 -j -I \
  -r zap_baseline_web.html -J zap_baseline_web.json -w zap_baseline_web.md
# Backend API
docker run --rm --network host -v "$PWD":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t http://localhost:3000/api/products -I \
  -r zap_baseline_api.html -J zap_baseline_api.json -w zap_baseline_api.md
```

`-I`: Exit code 0 khi chỉ có cảnh báo. `-r` / `-J` / `-w`: Report HTML, JSON, Markdown.

<!-- Nguồn: User_Guide §3.2; target API là /api/products vì backend không có route ở / (§6) -->

---

## ZAP, lần quét đầu: Đọc report

| Target | URL tìm thấy | WARN | FAIL | PASS | Rủi ro cao nhất |
| --- | --- | --- | --- | --- | --- |
| Web `:5173` | 45 | 9 | 0 | 58 | Medium: Chưa đặt CSP, thiếu header chống clickjacking |
| API `:3000` | 6 | 6 | 0 | 61 | Medium: CORS `*`, CSP |

- **True positive** (đã kiểm bằng `curl -I`): `Access-Control-Allow-Origin: *`, `X-Powered-By: Express`, thiếu các header bảo mật.
- **False positive (3/16):** `?token=` trong WebSocket hot-reload của Vite; "suspicious comments" và "timestamp" nằm trong `node_modules`.
- **Bỏ sót: Cả 5 lỗi phân quyền.** Spider API chỉ tới được `/`, `/api`, `/api/products`.

<!-- Nguồn: User_Guide §3.2 (chạy 16/10/2026, ZAP 2.17.0); triage admin/weekly/W04/23120046/zap_triage.md; ảnh report/img/zap/ -->

---

## ZAP, nâng cao 1: Checkpoint với Automation Framework

Một lệnh (backend EShop đang chạy ở `:3000`):

```bash
scripts/zap/run_a01.sh
```

Mỗi request ghi rõ câu trả lời mà một server **an toàn** phải đưa ra:

```yaml
- name: STT1 admin users list with user token
  url: http://localhost:3000/api/admin/users
  method: GET
  headers: ["Authorization:Bearer ${USER_TOKEN}"]
  responseCode: 403        # checkpoint: a normal user must be refused
```

Khi EShop trả lời sai, ZAP in ra: `Difference in response code values ... Expected : 403 Received : 200`.

<!-- Nguồn: User_Guide §4.3; scripts/zap/a01_access_control.yaml; scripts/zap/out/before/zap_a01_run.txt -->

---

## ZAP, nâng cao 2: Custom rule và lần chạy trước, sau khi sửa

- `scripts/zap/password_in_response.js`: Rule passive (Graal.js) báo alert **High** khi response JSON có `"password"`.
- `run_a01.sh` tạo lại database, đăng nhập `admin` và `test`, tạo các đơn hàng test, chạy ZAP, in tóm tắt, rồi tạo lại database.

| Kiểm tra (danh tính) | Câu trả lời an toàn | Trước | Sau `fix_a01.patch` |
| --- | --- | --- | --- |
| Danh sách user và đơn hàng của admin (token user) | 403 | **200** | 403 |
| Tạo sản phẩm (không token) | 401 | **200** | 401 |
| Đơn hàng của người khác (không token / token user) | 401 / 404 | **200 / 200** | 401 / 404 |
| Tự đặt `role` thành admin (token user) | 400 | **200** | 400 |
| `GET /api/users/me` | không có `password` | **Alert High** | không có alert |

<!-- Nguồn: User_Guide §4.3, §4.5.2 bước 6; scripts/zap/out/before/, out/after/ -->

---

## ZAP: Record & Playback, Data-driven, Checkpoints

| Phần | Cách làm với ZAP | File |
| --- | --- | --- |
| Record & Playback | Job `requestor` phát lại 7 request phân quyền đã ghi | `scripts/zap/a01_access_control.yaml` |
| Data-driven | Job thứ hai sinh từ file CSV: mỗi dòng một `GET /api/orders/{id}`, mã mong đợi lấy từ dòng đó | `scripts/zap/a01_bola_orders.csv` |
| Checkpoints | `responseCode` cho từng request; lệch là có lỗi. Đối chứng dương: `GET /api/users/me` → 200, đơn của chính user test → 200 | Cùng plan |

<!-- Nguồn: User_Guide §4.1, §4.3 -->

---

## ZAP, data-driven: Một mẫu request × các dòng CSV

```text
order_id,placed_by,expected_code
1,admin,404      # someone else's order -> must look like it does not exist
2,test,200       # own order -> positive control, proves the token works
7,none,404       # never created
```

| Dòng (10) | Mong đợi | Trước khi sửa | Sau khi sửa |
| --- | --- | --- | --- |
| Đơn của admin 1, 3, 4, 6 | 404 | **200 ×4** | 404 |
| Đơn của user test 2, 5 | 200 | 200 | 200 |
| Id không tồn tại 7–10 | 404 | 404 | 404 |
| **Tóm tắt** | | `10 rows, 4 checkpoint mismatches` | `10 rows, 0 checkpoint mismatches` |

Thêm ca = thêm một dòng vào CSV; plan không đổi.

<!-- Trong ZAP Desktop, Fuzzer cho thấy cùng kiểu 200/404, nhưng không có checkpoint mã mong đợi và không chạy không giao diện được. Nguồn: User_Guide §4.3 (trích CSV kèm chú thích như trong đó); scripts/zap/out/before/zap_a01_run.txt, out/after/zap_a01_run.txt -->

---

## Khi ZAP đánh lừa (1): Baseline scan sạch

| Bước | Trên EShop |
| --- | --- |
| **ZAP nói** | Baseline: 0 alert phân quyền |
| **Thực tế** | Cả 5 lỗi phân quyền đều khai thác được. Spider không tới được các route admin, đơn hàng, hồ sơ, và passive scan không so được người dùng nào được làm gì |
| **Cách phòng** | Checkpoint có đăng nhập với danh tính thứ hai (`run_a01.sh`); không bao giờ coi "không có alert" là "an toàn" |

<!-- Nguồn: User_Guide §3.2, §4.5.2 bước 7, §5 dòng 6 -->

---

## Khi ZAP đánh lừa (2): Plan checkpoint không kiểm gì cả

| Bước | Trên EShop |
| --- | --- |
| **ZAP nói** | Lần chạy đầu: Mọi request có đăng nhập đều nhận 403, nên kiểm tra admin "qua" |
| **Thực tế** | ZAP không thay `${VAR}` bên trong `headers:`; nó gửi nguyên chuỗi `${USER_TOKEN}` |
| **Cách phòng** | Điền giá trị vào một bản sao tạm của plan (`run_a01.sh` làm việc này); đối chứng dương (token hợp lệ → 200) phải qua trong cùng lần chạy |
| **Thêm** | Checkpoint chỉ so mã trạng thái: Một 403 mà vẫn ghi dữ liệu sẽ qua, nên việc đổi `role` được đọc lại để kiểm. Rule password chỉ khớp đúng khóa `"password"` |

<!-- Nguồn: User_Guide §4.3 (khung cảnh báo), §4.5.2 bước 7, §6 -->

---

## Video: OWASP ZAP trên EShop

Tóm tắt: <!-- TODO video link --> 2–3 dòng, viết sau khi dựng video.

Link: <!-- TODO video link -->

| Thời điểm | Đoạn | Nội dung |
| --- | --- | --- |
| <!-- TODO --> | Khái niệm | Spider, passive và active scan, alert, Automation Framework |
| <!-- TODO --> | Setup | Docker image, kiểm phiên bản, bản desktop |
| <!-- TODO --> | Demo đơn giản | Baseline scan và cách đọc report |
| <!-- TODO --> | Demo phức tạp | Checkpoint trước và sau khi sửa |
| <!-- TODO --> | Data-driven | Đơn hàng từ CSV, Fuzzer |
| <!-- TODO --> | Khi ZAP không xử lý được | Baseline sạch, plan không kiểm gì |

<!-- Link và timestamp điền CN 15/11 sau khi video lên YouTube (slides/Khung_deck.md §4) -->
