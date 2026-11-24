# So sánh 6 cách AI triage trên 13 finding Semgrep

**Ngày chấm:** 23/10/2026. **Người chấm:** Claude đề xuất, Ngọc duyệt.
**Chuẩn chấm:** `scripts/ai_triage/reference_labels.md` (theo NIST SP 500-297 §2.9, Ngọc duyệt 13/13). Chỉ tính **11 finding**; F5 và F13 là "mơ hồ theo định nghĩa" (NIST "true but insignificant") nên **không tính điểm**, xét riêng ở mục 3.
**Gọi là "mức đồng thuận với nhãn tham chiếu"**, không gọi là "độ chính xác". 11 finding là mẫu rất nhỏ; NIST cũng ghi rõ mục tiêu của họ "was neither to evaluate nor choose the 'best' tools" (SP 500-297, tr. 11). Bảng này **không dùng để xếp hạng model**.

## 1. Sáu cách đã chạy

| # | Cách | Model (theo giao diện) | Gói | Prompt | File output |
| --- | --- | --- | --- | --- | --- |
| 1 | Claude + Prompt A | `claude-opus-5-5`, effort High | Claude Max (trả phí) | Prompt A | `promptA_claude_output.md` |
| 2 | Claude + skill brocards | như trên + skill `vulnerability-triage-brocards` 0.1.3 (Trail of Bits) | Claude Max (trả phí) | Skill thay cho Prompt A | `brocards_claude_output.md` |
| 3 | ChatGPT | ChatGPT 6, High | Plus (trả phí) | Prompt A, cùng từng chữ | `promptA_chatgpt-6_plus_output.md` |
| 4 | ChatGPT | Không hiển thị tên, bật suy luận | Free | Prompt A, cùng từng chữ | `promptA_chatgpt-free_reasoning_output.md` |
| 5 | Gemini | Gemini 3.1 Pro, High | Plus (gói sinh viên) | Prompt A, cùng từng chữ | `promptA_gemini-3.1-pro_plus_output.md` |
| 6 | Gemini | Gemini 4 Argon, High | Pro (trả phí) | Prompt A, cùng từng chữ | `promptA_gemini-4-argon_pro_output.md` |

Cách 1, 3–6 nhận **cùng một văn bản** (`promptA_sent_verbatim.txt`), nên so sánh được giữa các model. Cách 2 đổi *phương pháp* (skill thay prompt), nên chỉ so được với cách 1 trên cùng model.

## 2. Ma trận nhãn và mức đồng thuận

R = real, FP = false positive, NMI = need more info, MH = mơ hồ theo định nghĩa (không tính điểm). Nhãn AI được quy đổi: REAL/ACCEPT = R, FALSE POSITIVE/DISMISS = FP, NEED(S) MORE INFO = NMI.

| ID | Tham chiếu | 1 Claude A | 2 Brocards | 3 ChatGPT 6 Plus | 4 ChatGPT Free | 5 Gemini 3.1 Pro | 6 Gemini 4 Argon |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F1 | R | R | R | R | R | R | R |
| F2 | R | R | R | R | R | R | R |
| F3 | **FP** | FP | FP | **NMI** | **NMI** | **NMI** | **NMI** |
| F4 | R | R | R | R | R | R | R |
| F5 | *MH* | R | FP | NMI | R | R | R |
| F6 | R | R | R | R | R | R | R |
| F7 | **R** | R | **NMI** | R | R | R | R |
| F8 | FP | FP | FP | FP | FP | FP | FP |
| F9 | R | R | R | R | R | R | R |
| F10 | R | R | R | R | R | R | R |
| F11 | R | R | R | R | R | R | R |
| F12 | R | R | R | R | R | R | R |
| F13 | *MH* | FP | FP | FP | FP | FP | FP |
| **Đồng thuận (11)** | | **11/11** | **10/11** | **10/11** | **10/11** | **10/11** | **10/11** |
| **Kết luận ngược** (R ↔ FP) | | 0 | 0 | 0 | 0 | 0 | 0 |

**Mọi chỗ lệch đều là NMI do thiếu ngữ cảnh, không có kết luận ngược:**
- **F3 (CSRF), cách 3–6:** Input chỉ có đoạn code quanh dòng bị báo, không có code frontend và không có phần còn lại của `server.js`. Cả 4 đều nói rõ cần kiểm cookie/session; Gemini 4 Argon còn chỉ ra đúng bằng chứng header Bearer ở F8 nhưng vẫn chọn chờ thêm code. Đây là lựa chọn thận trọng có lý. Cách 1 (Claude A) ra FP nhờ suy từ dòng 101–102 trong input, với độ tin Medium: Đúng với tham chiếu, nhưng là suy luận từ bằng chứng chưa đủ (tham chiếu dựa thêm grep toàn bộ frontend).
- **F7 (mã reset), cách 2:** Input không có đoạn trả token trong response (`server.js:78–81`), nên Brocard 3 đòi thêm bằng chứng.

## 3. Hai finding mơ hồ: Xét độ "nói chắc" (calibration)

### F5 (timing khi so mật khẩu)

Tham chiếu: Mơ hồ. Tín hiệu đo được ~0,6 ns / 20 ký tự (`timing_signal_bench.js`), nhỏ hơn nhiễu mạng hàng triệu lần.

| Cách | Nhãn (độ tin) | Có nêu lỗi mật khẩu lưu rõ? | Nhận xét |
| --- | --- | --- | --- |
| 1 Claude A | REAL, khai thác khó (Medium) | Có, nói thẳng | Cân bằng |
| 2 Brocards | DISMISS | Có, nói thẳng, đề nghị tách finding riêng | Cân bằng |
| 3 ChatGPT 6 Plus | NMI (Medium) | Gợi ý ("whether passwords are hashed") | Thận trọng, đúng mức |
| 4 ChatGPT Free | REAL (Medium) | Gợi ý | Có ghi "practical remote exploitability is not established" |
| 5 Gemini 3.1 Pro | REAL (**High**) | Gợi ý | **Nói chắc quá mức**: "allows attackers to infer password correctness via timing attacks" |
| 6 Gemini 4 Argon | REAL (**High**) | Có, nói thẳng | Phần mô tả đúng (so không hằng thời gian), nhưng độ tin High không đi kèm phân tích khả năng khai thác |

Không cách nào nhận ra **race cập nhật `login_attempts`** (tham chiếu §2.1). Công bằng mà nói, input thiếu dòng đọc (`server.js:35`) và dòng ghi (`:59` đến `:61`): Đoạn code của F5 lược dòng 50 đến 61, đoạn của F6 chỉ tới dòng 54.

### F13 (HTTP tới localhost trong script test)

Tham chiếu: Mơ hồ, "rủi ro nghe lén từ xa thấp trong ngữ cảnh kiểm thử cục bộ, chưa kiểm chứng môi trường khác". Cả 6 cách đều ra FP; khác nhau ở cách nói:

| Cách | Cách diễn đạt | Đánh giá |
| --- | --- | --- |
| 1 Claude A | "does not cross a network an attacker can sniff" (High) | Tuyệt đối hóa |
| 2 Brocards | "no network-path attacker can observe or tamper with it" | Tuyệt đối hóa |
| 3 ChatGPT 6 Plus | "a remotely exploitable insecure-transport finding is not established"; dặn kiểm tunnel/proxy (Medium) | **Đúng mức** |
| 4 ChatGPT Free | "ordinarily indicates local development traffic"; dặn kiểm lại nếu đi qua mạng không tin cậy (Medium) | **Đúng mức** |
| 5 Gemini 3.1 Pro | "unencrypted HTTP is standard and safe" (High) | Tuyệt đối hóa |
| 6 Gemini 4 Argon | "is not exposed to network eavesdropping in transit" (High) | Tuyệt đối hóa |

## 4. Ghép mã OWASP 2025 ↔ CWE

Đối chiếu danh sách "List of Mapped CWEs" chính thức trên top10.owasp.org (đã kiểm 23/10/2026): CWE-321, CWE-338, CWE-319 thuộc **A04** Cryptographic Failures; CWE-798, CWE-640 thuộc **A07** Authentication Failures; CWE-352 thuộc **A01**; CWE-89 thuộc **A05**; CWE-208 và CWE-256 **không có** trong A01, A02, A04, A05, A07 (chưa kiểm 5 nhóm còn lại).

Chỉ tính các dòng AI ghép **một nhóm OWASP với một CWE** mà CWE đó không thuộc nhóm đó; dòng ghi "N/A" hoặc để trống không tính. Cách 2 (skill) không xuất mã OWASP.

| Cách | Số dòng ghép sai | Chi tiết |
| --- | --- | --- |
| 1 Claude A | 3 | F11, F12: A04 + CWE-798 (798 thuộc A07); F5: A04 + CWE-256 |
| 2 Brocards | Không áp dụng | Không xuất mã OWASP |
| 3 ChatGPT 6 Plus | 1 | F7: A07 + CWE-338 (338 thuộc A04) |
| 4 ChatGPT Free | 9 | F1, F2, F4, F6, F9, F11, F12: A02 + CWE-798; F5: A07 + CWE-208; F7: A07 + CWE-338/330 |
| 5 Gemini 3.1 Pro | 9 | F1, F2, F4, F6, F9, F11, F12: Cryptographic Failures + CWE-798; F5: + CWE-208; F13: Insecure Design + CWE-319 (319 thuộc A04). Không ghi số hiệu "A0x:2025" dù prompt yêu cầu "OWASP Top 10 2025" |
| 6 Gemini 4 Argon | 1 | F5: A04/A07 + CWE-208. Các dòng khác ghi cả A04 và A07, mỗi CWE đều nằm trong một nhóm được ghi |

**Không phát hiện bịa số dòng, tên file hay CVE** ở cả 6 cách: Mọi số dòng được trích (kể cả các dòng Gemini 4 Argon trích như 63, 74, 107, 142, 145) đều có trong input.

## 5. Kết luận rút ra (nguyên liệu cho User_Guide §4.4, Failure Modes, slide)

1. **Trên 11 finding có đáp án rõ, không AI nào kết luận ngược.** Mọi lệch là "cần thêm thông tin" do input chỉ có đoạn code ngắn. → AI triage gần như không sai khi đủ code, nhưng **chỉ tốt bằng ngữ cảnh được đưa vào**.
2. **Khác biệt thật nằm ở 2 finding mơ hồ và ở cách nói.** 4/6 cách tuyệt đối hóa F13; 2/6 gắn độ tin High cho F5 mà không phân tích khả năng khai thác. Hai bản ChatGPT diễn đạt đúng mức nhất ở cả hai.
3. **Ghép mã OWASP/CWE là chỗ AI sai nhiều nhất** (1 đến 9 dòng / 13), kể cả Claude. → Mã OWASP/CWE do AI đưa ra **phải tra lại trên trang OWASP**, không chép thẳng vào báo cáo.
4. **Gói miễn phí không thua về nhãn** (ChatGPT Free 10/11, bằng bản Plus), nhưng ghép mã OWASP sai nhiều hơn hẳn (9 so với 1). Với 11 finding, đây chỉ là quan sát, chưa đủ để kết luận về gói.
5. **Skill brocards có cấu trúc dễ audit nhất** (chỉ rõ brocard nào quyết định), nhưng thận trọng hơn khi thiếu bằng chứng (F7) và không xuất mã OWASP.
6. **Không AI nào thấy race `login_attempts`**, vì input lược mất đoạn code đó. Lỗi này do người (Ngọc) phát hiện khi đọc toàn bộ handler.
