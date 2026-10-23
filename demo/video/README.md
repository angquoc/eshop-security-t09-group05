# demo/video/ — Mã nguồn dựng video demo T09

**Người dựng:** Hồ Thùy Hương (23120046) · **Ngày:** 23/10/2026 · **Bản render:** `T09Demo_final.mp4`, 7:23, 1920×1080 (file video không commit, link YouTube ở `demo/Demo_Videos.md`).

Video = **animation lý thuyết** (Remotion) xen kẽ **clip quay màn hình thật** của từng thành viên; mọi cảnh có **thuyết minh TTS** tiếng Anh. Thứ tự: Mở đầu → Semgrep (An) → OWASP ZAP (Hương) → Claude/AI (Ngọc) → Tổng kết.

| File | Nội dung |
| --- | --- |
| `plan.ts` | Danh sách 38 cảnh (14 lý thuyết, 24 demo): tiêu đề, bullet, lời đọc, clip + đoạn cắt + tốc độ. Nguồn duy nhất cho hình và giọng |
| `SeminarVideo.tsx` | Composition Remotion: nền trắng chữ đen, phụ đề 1 dòng, clip demo có dải phụ đề riêng, giữ khung cuối nếu lời đọc dài hơn clip |
| `generate-t09demo-audio.ts` | Tạo `manifest.json` + `audioData.ts` (thời lượng từng cảnh) từ file giọng đọc |
| `gen_tts.py` | Sinh giọng đọc bằng Python `edge-tts` 7.3.1 (`en-US-AndrewNeural`, +10%) |
| `Kich_ban_loi_thuyet_minh.md` | Bản đọc duyệt của toàn bộ lời đọc, ghi người duyệt từng cảnh (tự sinh từ `plan.ts`) |

**Tái tạo video** (project Remotion `fit-video-template`, Node 22; clip của 3 người đặt ở `public/clips/T09Demo/`):

```bash
cp demo/video/{plan.ts,SeminarVideo.tsx} <fit-video-template>/src/T09Demo/
cp demo/video/generate-t09demo-audio.ts <fit-video-template>/scripts/
cd <fit-video-template>
npx tsx -e 'import {plan} from "./src/T09Demo/plan"; console.log(JSON.stringify(plan.map(s=>({id:s.id,text:s.narration}))))' > narr.json
python3 <repo>/demo/video/gen_tts.py narr.json public/audio/T09Demo   # cần: pip install edge-tts
npx tsx scripts/generate-t09demo-audio.ts                              # dùng lại mp3 có sẵn, ghi manifest
npx remotion render T09Demo out/T09Demo_final.mp4
```

Ghi chú: thư viện Node `edge-tts-universal` 1.4.0 của template bị dịch vụ Edge trả **403**, nên giọng được sinh bằng bản Python rồi script Node chỉ đọc lại thời lượng.

**Khai báo AI:** giọng đọc = Edge TTS (Microsoft, online); code animation và lời đọc do Claude Code soạn từ báo cáo, file ý chính của Ngọc, kịch bản của An và nội dung clip; Hương duyệt toàn bộ; An và Ngọc cần duyệt lời đọc phần của mình (chưa duyệt lúc commit). Clip demo do từng thành viên tự quay trên máy mình. Template gốc: fit-video-template (Cuong IT).
