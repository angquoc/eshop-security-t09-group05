# Dàn ý kịch bản thuyết trình (buổi T4 2/12/2026)

Bản dàn ý: 6/11/2026 (Ngọc). Bản đủ (lời nói từng câu, lệnh dán sẵn) làm T6 20/11, chốt sau buổi demo nội bộ (tập dượt lần 1) CN 22/11 và buổi trình bày thử với GVTH (book lịch 23–24/11, ngày thử do GVTH xếp; lịch lùi 1 tuần ngày 20/11 vì lớp nghỉ) (`admin/Roadmap_W06-W12.md` mục 1, phụ lục E).
Các mốc thời gian và phân vai dưới đây là **đề xuất**: Cả nhóm sửa khi tập dượt.

## 1. Khung thời gian

- Topic T09 có 40 phút: 10 phút lý thuyết chung (nhóm T09 kia), sau đó mỗi nhóm 15 phút. **15 phút của Group05 gồm demo, activity và Q&A**, lố tối đa 3–5 phút (`admin/Yeu_cau_mon_hoc.md` mục 7).
- Chia (Ngọc chốt 20/11): Mở đầu + demo khoảng 9 phút | Tổng kết khoảng 30 giây | Activity khoảng 5 phút | Q&A khoảng 30 giây. Tổng kết đặt trước activity: Phần trình bày xong hết rồi mới tới activity, Q&A ở cuối.
- Live demo trên terminal và IDE thật, không phát video thay cho live. Mỗi phần demo có video dự phòng (đúng đoạn, đúng timestamp) nếu mất mạng hoặc lệnh lỗi.
- Rule of pairing: Buổi demo có ít nhất 1 tính năng tool truyền thống + 1 tính năng AI.

## 2. Phân vai (đề xuất)

| Vai | Người | Ghi chú |
| --- | --- | --- |
| Mở đầu, demo AI, tổng kết | Ngọc | |
| Demo Semgrep | An | Bấm giờ khi không trình bày |
| Demo ZAP | Hương | Bấm giờ khi không trình bày |
| Điều phối activity | Ngọc | An, Hương đi hỗ trợ các nhóm |
| Q&A | Cả nhóm | Câu hỏi về tool nào thì người phụ trách tool đó trả lời |

Mỗi người phải tự demo được cả phần của mình mà không cần người khác (Briefing S3).

## 3. Dàn ý từng phần

| Thời gian | Phần | Người | Màn hình | Ý chính | Thao tác | Dự phòng |
| --- | --- | --- | --- | --- | --- | --- |
| 0:00–0:30 | Mở đầu | Ngọc | Slide ★ bìa, ★ vấn đề mở đầu | Nối từ phần lý thuyết chung: "Nhóm A, 3 tool, 1 câu hỏi: tool nào tìm ra lỗi nào". Nêu vấn đề: Client gửi tổng tiền 1 và EShop lưu đơn | Chuyển slide | |
| 0:30–3:20 | Semgrep (SAST) | An | Terminal + IDE | Ruleset OWASP chạy xong nhưng không báo lỗi injection nào; custom rule bắt được; đọc kết quả ra sao | Chạy `p/owasp-top-ten` (User_Guide §3.1), mở code chỗ SQLi, chạy custom rule (§4.2) | Video chương Semgrep, đoạn demo phức tạp |
| 3:20–6:10 | ZAP (DAST) | Hương | ZAP + terminal | Baseline không thấy lỗi A01; checkpoint có đăng nhập thấy đủ 5 lỗi; sau khi sửa thì qua | Chạy Automation Framework trước và sau khi sửa (§4.3) | Video chương ZAP, đoạn demo phức tạp |
| 6:10–9:00 | AI (Claude) | Ngọc | Claude Code trong VS Code | Cùng một prompt cho output của tool; AI tìm lỗi logic coupon mà Semgrep, ZAP không thấy; người phải kiểm lại từng kết luận | Chạy Prompt D trên luật coupon (§4.4, khoảng 40 giây), trong lúc chờ giải thích prompt; kiểm 1 kết luận bằng request thật | Output đã lưu `scripts/ai_triage/promptD_fr09_claude_output.md` + video chương AI |
| 9:00–9:30 | Tổng kết | Ngọc | Slide ★ so sánh + failure modes, ★ tổng kết | 3 ý: Mỗi tool thấy một phần lỗi; triage tốn công hơn quét; AI nhanh nhưng mọi kết luận cần kiểm | Chuyển slide | |
| 9:30–14:30 | Activity | Ngọc điều phối | Slide ★ link/QR | Nói luật trong 1 câu (luật chi tiết và đáp án nằm sẵn trên web hoặc quiz): Gán nhãn REAL / FP / NEED MORE INFO theo thứ tự ưu tiên, tối thiểu P1, P2 | Chiếu QR, bấm giờ; hết giờ thì nhắc lớp xem đáp án trên web hoặc quiz, nói nhanh 1 câu về P1 | Bản in worksheet; quiz nếu web lỗi |
| 14:30–15:00 | Q&A | Cả nhóm | Giữ slide link/QR activity | | | Phần lố dồn vào đây, không kéo dài demo |

## 4. Nếu trễ giờ thì cắt theo thứ tự

1. Bỏ bước kiểm lại bằng request thật ở phần AI, chỉ nói kết quả đã kiểm ở slide.
2. Phần Semgrep chỉ chạy custom rule, nói kết quả ruleset OWASP bằng slide.
3. Activity chỉ làm P1, P2.

Không cắt: Ít nhất 1 tính năng truyền thống + 1 tính năng AI chạy live; phần tổng kết (tiêu chí 8 của phiếu đánh giá).

## 5. Còn chờ chốt

- ⏳ Activity là web hay quiz (M5, Ngọc quyết T6 20/11): Quyết định thao tác ở dòng 9:30–14:30.
- ⏳ Nội dung demo cụ thể của từng tool: An, Hương góp ý dòng của mình.
- ⏳ Mốc thời gian: Bấm giờ thật ở buổi demo nội bộ (tập dượt lần 1) CN 22/11, chấm bằng phiếu của lớp (8 tiêu chí + điểm 1–10).
