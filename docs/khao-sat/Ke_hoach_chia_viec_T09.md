# Kế hoạch chia việc T09 — Security Testing (DAST/SAST)

**Hai nhóm cùng chủ đề:** Nhóm 05 và Nhóm [điền số nhóm kia]<br>
**SUT:** EShop<br>
**Trạng thái:** Bản đề xuất — hai nhóm cần thống nhất các mục đánh dấu *(cần chốt)*.<br>
**Hạn chốt danh sách lỗ hổng & chia việc:** 06/10/2026.

> ✅ **Đã chốt 06/10/2026 với nhóm kia:** Group05 nhận **Nhóm A — Logic ứng dụng & truy cập dữ liệu** (A01, A05, A06, A10, A09, SSRF), theo [eshop_vuln_feasibility_vi.md](eshop_vuln_feasibility_vi.md). Phương án chia "Phần A / Phần B" 8–8 ở mục 3 là bản đề xuất ban đầu, giữ lại để lưu vết. Phân công trong nhóm: Xem [admin/Phan_cong.md](../../admin/Phan_cong.md).

---

## 1. Nguyên tắc chung (theo góp ý của thầy)

1. **Dùng chung công cụ**, **chia đôi** phần **khái niệm / lỗi** (thầy nói 5-5 theo Top 10; danh sách gộp có 16 loại nên chia 8-8).
2. **Trọng tâm là "dùng tool tìm ra lỗi như thế nào"**, không phải liệt kê lỗi của EShop. EShop chỉ là **nơi demo**. Mỗi lỗi chỉ cần 1 câu định nghĩa, phần còn lại là cách tool phát hiện, bằng chứng, cách sửa.
3. **AI phải có prompt template**: lấy từ cộng đồng làm gốc, nhóm cải tiến nếu có bản tốt hơn. **So sánh nhiều agent**: chạy cùng một prompt trên Claude và ít nhất một agent khác (ChatGPT / Gemini) rồi so kết quả.
4. **Slide nền trắng, chữ đen, chữ to.** Thầy đọc slide là chính, nên mọi thứ quan trọng phải có trong slide.
5. **Single source**: tất cả file, link, video để chung **một chỗ**. Mỗi video có link kèm **tóm tắt nội dung**.

## 2. Bộ công cụ

| Vai trò | Công cụ | Dùng để | Nhóm dùng |
| --- | --- | --- | --- |
| SAST (truyền thống) | **Semgrep CE** | Quét mã nguồn EShop (`p/owasp-top-ten`, custom rule) | Cả hai |
| DAST (truyền thống) | **OWASP ZAP** | Quét app đang chạy: baseline scan, Zest (ghi & chạy lại), Fuzzer | Cả hai |
| DAST thủ công | **Burp Suite** | Chặn và sửa request bằng tay | Nhóm kia |
| AI (chính) | **Claude** + 1 agent để so sánh | Triage, viết PoC, gợi ý fix, sinh custom rule — qua prompt template chung | Cả hai |
| AI (tham khảo) | Semgrep Multimodal | Đối chiếu AI tích hợp trong tool | Cả hai |
| Hỗ trợ | `npm audit` / Snyk | Kiểm tra thư viện phụ thuộc | Phần A |

## 3. Cách chia lỗ hổng

**Quy trình đã thống nhất:** tổng hợp **toàn bộ** các loại lỗ hổng OWASP gần đây → đánh dấu loại nào EShop có → chia đôi sao cho hai bên ngang nhau cả về số loại lẫn số loại demo được trên EShop.

Chi tiết (tool tìm lỗi thế nào, vị trí demo trên EShop) nằm ở file **[Tong_hop_lo_hong_OWASP_EShop.md](Tong_hop_lo_hong_OWASP_EShop.md)**. Tóm tắt:

- **Nguồn:** OWASP Top 10 2021 + 2025 và OWASP API Security Top 10 2023. Gộp và loại trùng còn **16 loại**: EShop có rõ 12 🟢, có một phần 2 🟡, không có 2 🔴.
- **Chia đôi 8 – 8**, mỗi bên **6 🟢 + 1 🟡 + 1 🔴**, nên không bên nào ôm hết phần rủi ro:

| Phần A — Input, Configuration & Error Handling *(đề xuất: Nhóm 05)* | Phần B — Identity, Access & Secrets *(đề xuất: nhóm kia)* |
| --- | --- |
| 🟢 Injection (SQLi, XSS) *(nặng)* | 🟢 Broken Function Level Authorization (BFLA) *(nặng)* |
| 🟢 Security Misconfiguration | 🟢 Broken Object Level Authorization (BOLA / IDOR) |
| 🟢 Mishandling of Exceptional Conditions | 🟢 BOPLA (mass assignment + lộ dữ liệu) |
| 🟢 Insecure Design & Business Flows | 🟢 Cryptographic Failures |
| 🟢 Unrestricted Resource Consumption | 🟢 Authentication Failures |
| 🟢 Vulnerable Components / Supply Chain | 🟢 Software & Data Integrity Failures |
| 🟡 Improper Inventory Management | 🟡 Security Logging & Alerting Failures |
| 🔴 Unsafe Consumption of APIs | 🔴 SSRF |

- **Demo loại nào do mỗi nhóm tự quyết**, chỉ demo trên EShop (không demo ngoài EShop).

> Ruleset `p/owasp-top-ten` của Semgrep gắn nhãn theo bản 2021, cần ghi chú quy đổi sang 2025 trong báo cáo.

## 4. Sườn trình bày chung

Gộp từ sườn của hai nhóm:

1. **Cơ bản về security testing** — SAST/DAST, OWASP.
2. **Công cụ** — cài đặt và cách dùng (Semgrep, ZAP; Burp do nhóm kia trình bày).
3. **Các lỗ hổng nhóm phụ trách** — mỗi lỗ hổng theo khung ở mục 5.
4. **Prompt AI** → **so sánh giữa các agent**.
5. **Hoạt động lớp.**

## 5. Khung trình bày cho mỗi lỗ hổng

Hai nhóm dùng **cùng một khung** để slide và báo cáo đồng bộ:

1. **Cách hoạt động** — ngắn gọn (thầy muốn nhấn vào cách tìm, không giảng sâu lỗi là gì).
2. **Cách tìm bằng tool** — Semgrep (lệnh / rule), ZAP hoặc Burp (loại quét, alert).
3. **Cách tìm bằng AI** — prompt template + kết quả của Claude và agent so sánh.
4. **Bằng chứng (PoC)** — tái hiện được trên EShop.
5. **Cách sửa** — fix của AI so với fix đúng (brief T09 bắt buộc phần này).
6. **Công cụ nào bỏ sót / báo sai** — dùng cho mục Failure Modes.

## 6. Phần làm chung

| Hạng mục | Phụ trách |
| --- | --- |
| Lý thuyết riêng của từng lỗ hổng | Mỗi nhóm tự làm cho 8 loại của mình (không trùng vì khác loại lỗ hổng) |
| Lý thuyết cơ bản (SAST/DAST, OWASP) | *(cần chốt)* Nếu hai nhóm trình bày **cùng buổi** thì chỉ một nhóm nói; khác buổi thì mỗi nhóm tự làm |
| Hướng dẫn **Semgrep** / **ZAP** | Chia 1:1 — đề xuất Nhóm 05 làm Semgrep, nhóm kia làm ZAP *(cần chốt)* |
| Hướng dẫn **Burp** | Nhóm kia |
| **Prompt template** chung | Hai nhóm cùng soạn, mỗi nhóm thử trên lỗi của mình |
| **So sánh agent** (cùng prompt) | Mỗi nhóm chạy trên 8 loại của mình, gộp bảng kết quả |
| Hoạt động lớp **False-Positive Triage Sprint** (12 thẻ) | Mỗi nhóm góp **6 thẻ** từ phần của mình, khoảng 1/3 là báo sai |

## 7. Single source — một chỗ duy nhất

Đề xuất **một thư mục chung** (Drive hoặc GitHub) *(cần chốt nơi lưu)*, có file `README` mục lục dẫn tới mọi thứ:

```
T09_Security_Testing/
├── README.md               ← mục lục: link slide, báo cáo, video (kèm tóm tắt), code
├── 01_Ly_thuyet/
├── 02_Huong_dan_cong_cu/   (Semgrep, ZAP, Burp)
├── 03_Phan_A/              (8 loại của Phần A)
├── 04_Phan_B/              (8 loại của Phần B)
├── 05_Prompt_AI/           (template + kết quả so sánh agent)
├── 06_Hoat_dong_lop/       (thẻ triage + đáp án)
└── 07_Video/               (link + tóm tắt từng video)
```

Mỗi video ghi theo mẫu: **Tên — Link — Thời lượng — Tóm tắt 2–3 câu**.

## 8. Việc cần hai nhóm chốt

- [x] **(06/10)** Nhóm nào nhận Phần A / Phần B. → Đã chốt: Group05 nhận Nhóm A (xem ghi chú đầu file).
- [ ] Mỗi nhóm tự chọn loại nào để demo trên EShop.
- [ ] Hai nhóm trình bày cùng buổi hay khác buổi (quyết định ai nói lý thuyết cơ bản).
- [ ] Ai viết hướng dẫn Semgrep, ai viết ZAP.
- [ ] Agent dùng để so sánh với Claude (ChatGPT hay Gemini).
- [ ] Nơi lưu single source (Drive hay GitHub) và người quản lý.
- [ ] Mẫu slide chung (nền trắng, chữ đen, cỡ chữ).
- [ ] Mốc nộp nội bộ trước hạn Tuần 6/7.
