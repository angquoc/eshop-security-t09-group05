# Paper cho A05 và A10: Đọc README, chạy được không, cần gì (An, 13/11/2026)

Mục đích: Chuẩn bị cho việc chạy lại paper (M1, `admin/Roadmap_W06-W12.md` phụ lục A; Ngọc chốt 6/11 dời sang W11–W12, sau buổi trình bày). Yêu cầu của GV: Dùng code tác giả công bố, chạy lại kết quả đã công bố rồi thử trên trường hợp thực tế.
Cách làm: Đọc README của repo code, trang paper, và clone nông repo Graph.js để kiểm cấu trúc thư mục. **Chưa cài, chưa chạy tool.**

## A05: Graph.js

- **Paper:** M. Ferreira, M. Monteiro, T. Brito, M. E. Coimbra, N. Santos, L. Jia, J. Fragoso Santos, "Efficient Static Vulnerability Analysis for JavaScript with Multiversion Dependency Graphs," *Proc. ACM Program. Lang.* (PLDI), 2024, doi: 10.1145/3656394.
- **Code:** `github.com/formalsec/graphjs` (theo bản clone 13/11: commit mới nhất `41badf5`, 10/12/2025).
- **Phát hiện gì:** Quét tĩnh package npm; README ghi 4 loại: Prototype pollution (CWE-1321), OS command injection (CWE-78), arbitrary code execution (CWE-94), path traversal (CWE-22). **Không có SQL injection (CWE-89) và XSS (CWE-79)**, tức không trùng với 4 lỗi A05 của EShop (#23 SQLi, #24–#26 XSS).
- **Cần gì:** Docker + Python 3 (`docker build -t graphjs .`, chạy `./graphjs_docker.sh -f <file.js>`, nhận 1 file `.js`), hoặc chạy local với Node 18+ và Neo4j v5 (`python3 graphjs.py -f <file hoặc thư mục .js>`).
- **Chạy lại kết quả paper được không:** README trỏ tới thư mục `artifact-evaluation` (script tái tạo kết quả và hình của paper), nhưng **nhánh `main` hiện không có thư mục này** (clone 13/11: Chỉ có `tests/` với 122 file ví dụ, `tests/runTests.sh`). Cần tìm bản artifact ở tag cũ, Zenodo hoặc hỏi tác giả; nếu không có thì chỉ chạy được bộ `tests/` của repo.
- **Thử trên EShop:** Theo README thì chạy được (`-f eshop-sut/backend/server.js`, chưa thử), nhưng `server.js` không có sink nào thuộc 4 loại trên (grep 13/11: Không có `child_process`, `exec`, `eval`, `new Function`, đọc file theo input, gộp object từ `req.body`). Kết quả dự kiến: 0 finding, và đó là giới hạn phạm vi của tool, không phải EShop an toàn.
- **Nhận xét:** Graph.js không phát hiện được lỗi A05 của nhóm. Hai hướng: (a) Giữ Graph.js, chạy lại trên bộ ví dụ của tác giả, rồi ghi kết quả 0 finding trên EShop thành một failure mode "tool chỉ thấy loại sink nó biết" (giống `p/owasp-top-ten`); (b) Tìm paper có code cho SQLi/XSS trong Node.js. Paper ở bước 5 trên slide và User_Guide vẫn là Splendor (ISSTA 2023), không đổi.

## A10: ESSS (đề xuất thay paper C++ ICSE 2023 không có code)

- **Paper:** N. Dossche, B. Coppens, "Inference of Error Specifications and Bug Detection Using Structural Similarities," in *Proc. 33rd USENIX Security Symposium*, 2024, pp. 1885–1902. Trang: `usenix.org/conference/usenixsecurity24/presentation/dossche` (không có DOI).
- **Code:** `github.com/csl-ugent/ESSS` (giấy phép NCSA, theo `LICENSE.TXT`); artifact là VM VirtualBox trên Zenodo (`10.5281/zenodo.10843435`), có sẵn ESSS và LLVM. Paper đạt 3 badge Artifact Evaluation: Available, Functional, Reproduced.
- **Phát hiện gì:** Thiếu kiểm tra lỗi, kiểm tra lỗi sai, lan truyền lỗi sai, trong code **C/C++** (phân tích LLVM bitcode). Khớp về ý với lỗi #61 (callback bỏ qua `err`); #60 (import CSV không có transaction) không phải lỗi kiểm tra lỗi nên chỉ liên quan gián tiếp.
- **Cần gì:** Ubuntu 22.04, CMake, build LLVM 14.0.6 + clang; RAM ≥ 8 GiB. Hoặc dùng VM trên Zenodo (dễ hơn). Code của mình phải build sang bitcode bằng `wllvm`.
- **Chạy lại kết quả paper được không:** Có script chạy lại (chưa thử): `evaluation/run-my-<program>.sh` cho từng benchmark (OpenSSL, OpenSSH, PHP, zlib, libpng, freetype2, libwebp) và `compute_my_stats.py` tính precision, recall, F1. Kết quả công bố (abstract trên trang USENIX): 827 bug tiềm năng, 541 đúng, 279 false positive (541 + 279 = 820, lệch 7 so với 827; cần xem bảng trong paper khi chạy lại); 46 bản vá được chấp nhận. Thời gian chạy: README không ghi.
- **Thử trên EShop:** **Không được.** ESSS không đọc JavaScript; EShop là Node.js. "Trường hợp thực tế" phải là một project C khác.
- **Nhận xét:** ESSS là paper duy nhất mình tìm được cho A10 vừa có code vừa có badge Reproduced, nhưng không áp dụng trực tiếp cho EShop. Trên EShop, ý tưởng "callback bỏ qua `err`" đã được nhóm kiểm bằng grep + đọc code (User_Guide §4.5.3).

## Đề xuất gửi nhóm (Roadmap mục 4.3 và phụ lục A)

1. **A10:** Chọn ESSS, ghi rõ giới hạn: Chạy lại trên VM artifact (1–2 benchmark nhỏ như zlib, libpng), "trường hợp thực tế" là 1 project C nhỏ, không phải EShop. Nhóm chốt ở lần họp tới; nếu GV yêu cầu phải thử trên EShop thì cần tìm paper khác.
2. **A05:** Giữ Graph.js theo hướng (a) ở trên, vì có Docker và theo README nhận được file `.js` của EShop; kết quả 0 finding trên EShop đưa vào failure modes. Trước W11 cần tìm bản artifact (tag cũ hoặc Zenodo).
3. **Việc dở của An cho mục 4.3:** Chỉ có hai ý trên (`semgrep login` + `fp-check` đã có trong lịch W12). Ngọc cập nhật Roadmap vì Ngọc sở hữu file này.
