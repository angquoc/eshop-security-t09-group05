// Content of the final deck (v4, 13/11/2026). One entry per slide; every text is T(english, vietnamese).
// Rules (Ngọc, 13/11): Slides are for presenting. Short sentences that read clearly (no shorthand);
// concept slides do not jump to EShop; no references ("User_Guide §x") and no member names on slides
// (except the cover and the team slide); results are real screenshots or saved output; every slide must have
// a clear point. Details, full commands and sources go to `notes`.
// Layouts (build.js): cover, section, cards, steps, images, terminal, grid, flow, pills, table, qr.

const T = (en, vi) => ({ en, vi });

const INTRO = T("Introduction", "Mở đầu");
const intro = [
  {
    layout: "cover", section: INTRO,
    kicker: T("T09 Security Testing (SAST / DAST)", "T09 Security Testing (SAST / DAST)"),
    title: T("Security testing on EShop", "Kiểm thử bảo mật EShop"),
    subtitle: T("Semgrep, OWASP ZAP and AI", "Semgrep, OWASP ZAP và AI"),
    members: T("Group05: Trần Thanh An, Hồ Thùy Hương, Nguyễn Thị Ánh Ngọc", "Group05: Trần Thanh An, Hồ Thùy Hương, Nguyễn Thị Ánh Ngọc"),
    course: T("CS423/CSC13003 Software Testing (AI-First 2026)", "CS423/CSC13003 Kiểm thử phần mềm (AI-First 2026)"),
    icons: [{ icon: "FaCode", tone: "teal" }, { icon: "FaGlobe", tone: "slate" }, { icon: "FaRobot", tone: "orange" }],
    notes: T("System under test: EShop, commit 85af3ba (Node + Express + SQLite backend, two React frontends). Repo: https://github.com/angquoc/eshop-security-t09-group05. Full guide: report/User_Guide.md.",
      "Hệ thống được kiểm thử: EShop, commit 85af3ba (backend Node + Express + SQLite, hai frontend React). Repo: https://github.com/angquoc/eshop-security-t09-group05. Hướng dẫn đầy đủ: report/User_Guide.md."),
  },
  {
    layout: "grid", section: INTRO, cols: 3, iconSize: 0.7, headSize: 20,
    kicker: T("Introduction | Agenda", "Mở đầu | Nội dung"),
    title: T("The talk in six parts", "Bài trình bày gồm sáu phần"),
    items: [
      { tone: "slate", head: T("Background", "Kiến thức chung"), lines: T(["Goal, six principles, four approaches"], ["Mục tiêu, sáu nguyên lý, bốn hướng tiếp cận"]) },
      { tone: "teal", head: T("Semgrep", "Semgrep"), lines: T(["SAST: Read the source code"], ["SAST: Đọc mã nguồn"]) },
      { tone: "teal", head: T("OWASP ZAP", "OWASP ZAP"), lines: T(["DAST: Send requests to the running app"], ["DAST: Gửi request tới app đang chạy"]) },
      { tone: "orange", head: T("AI", "AI"), lines: T(["Triage tool output, review business rules"], ["Phân loại kết quả của tool, đọc quy tắc nghiệp vụ"]) },
      { tone: "brick", head: T("Vulnerabilities", "Lỗ hổng"), lines: T(["A01, A05, A06, A09, A10 and SSRF on EShop"], ["A01, A05, A06, A09, A10 và SSRF trên EShop"]) },
      { tone: "slate", head: T("Wrap-up", "Tổng kết"), lines: T(["Who found what, activity, questions"], ["Ai tìm ra lỗi nào, activity, hỏi đáp"]) },
    ],
    notes: T("Our scope (the two T09 groups split the OWASP items on 06/10/2026): A01, A05, A06, A09, A10 and SSRF. Every tool chapter follows the same path: what it sees, install and first run, a real result, an advanced feature, and how it misled us. Source: slides/Khung_deck.md.",
      "Phạm vi của nhóm (hai nhóm T09 chia các mục OWASP ngày 06/10/2026): A01, A05, A06, A09, A10 và SSRF. Mỗi chương tool đi cùng một đường: Thấy được gì, cài và chạy lần đầu, kết quả thật, tính năng nâng cao, và tool đã đánh lừa nhóm ra sao. Nguồn: slides/Khung_deck.md."),
  },
];

const BG = T("Background", "Kiến thức chung");
const background = [
  {
    layout: "section", num: 1, section: BG,
    kicker: T("Part 1", "Phần 1"),
    title: T("Background", "Kiến thức chung"),
    tagline: T("Find the weakness before the attacker does", "Tìm ra lỗ hổng trước kẻ tấn công"),
    notes: T("Backup for the shared theory part (the other T09 group presents it). Source: User_Guide §1; lecture S11.1.",
      "Dự phòng cho phần lý thuyết chung (nhóm T09 kia trình bày). Nguồn: User_Guide §1; bài giảng S11.1."),
  },
  {
    layout: "flow", section: BG,
    kicker: T("Background | Goal", "Kiến thức chung | Mục tiêu"),
    title: T("Security testing: Find it before attackers", "Kiểm thử bảo mật: Tìm lỗi trước kẻ tấn công"),
    items: [
      { icon: "FaGem", tone: "teal", head: T("Assets", "Tài sản"), text: T("Data and functions worth protecting", "Dữ liệu và chức năng cần bảo vệ") },
      { icon: "FaUserSecret", tone: "slate", head: T("Threats", "Mối đe dọa"), text: T("Who would attack, and how", "Ai muốn tấn công, và bằng cách nào") },
      { icon: "FaBug", tone: "brick", head: T("Weaknesses", "Điểm yếu"), text: T("Where an attack can succeed", "Chỗ mà tấn công có thể thành công") },
      { icon: "FaGaugeHigh", tone: "orange", head: T("Risk", "Rủi ro"), text: T("How bad it is if exploited", "Nghiêm trọng ra sao nếu bị khai thác") },
      { icon: "FaWrench", tone: "teal2", head: T("Fix", "Sửa"), text: T("Fix the root cause, then test again", "Sửa gốc lỗi, rồi kiểm lại") },
    ],
    takeaway: T("Finding is the easy half. Triage and proof of each result take the real work.", "Tìm ra chỉ là nửa dễ. Phân loại và chứng minh từng kết quả mới tốn công."),
    notes: T("Security testing is non-functional testing that finds vulnerabilities, threats and risks. Goal: identify the assets, the threats and weaknesses aimed at them and the level of risk, then drive the fix. Source: User_Guide §1.1; lecture S11.1.",
      "Kiểm thử bảo mật là kiểm thử phi chức năng nhằm phát hiện lỗ hổng, mối đe dọa và rủi ro. Mục tiêu: Xác định tài sản, mối đe dọa và điểm yếu nhắm vào chúng, mức rủi ro, rồi thúc đẩy việc sửa. Nguồn: User_Guide §1.1; bài giảng S11.1."),
  },
  {
    layout: "grid", section: BG, cols: 3, iconSize: 0.65, headSize: 20,
    kicker: T("Background | Principles", "Kiến thức chung | Nguyên lý"),
    title: T("Six principles that security testing protects", "Sáu nguyên lý mà kiểm thử bảo mật bảo vệ"),
    items: [
      { icon: "FaLock", tone: "teal", head: T("Confidentiality", "Confidentiality"), lines: T(["Only authorised people can read the data"], ["Chỉ người được phép mới xem được dữ liệu"]) },
      { icon: "FaShieldHalved", tone: "teal", head: T("Integrity", "Integrity"), lines: T(["People without rights cannot change the data"], ["Người không có quyền không sửa được dữ liệu"]) },
      { icon: "FaIdCard", tone: "slate", head: T("Authentication", "Authentication"), lines: T(["Verify who is accessing"], ["Xác minh đúng ai đang truy cập"]) },
      { icon: "FaUserLock", tone: "slate", head: T("Authorization", "Authorization"), lines: T(["Each role can only do its own work"], ["Mỗi vai trò chỉ làm được việc của mình"]) },
      { icon: "FaServer", tone: "orange", head: T("Availability", "Availability"), lines: T(["The system is there when needed"], ["Hệ thống có sẵn khi cần dùng"]) },
      { icon: "FaFileSignature", tone: "orange", head: T("Non-repudiation", "Non-repudiation"), lines: T(["Nobody can deny an action they took"], ["Không chối được hành động đã làm"]) },
    ],
    notes: T("Each bug in our scope breaks at least one principle; the vulnerability slides name which one. EShop examples (checked in code) are in User_Guide §1.2: any order readable without login (confidentiality), checkout stores the client total (integrity), hardcoded JWT key (authentication), no route checks the role (authorization), no security event is logged (non-repudiation).",
      "Mỗi lỗi trong phạm vi của nhóm phá ít nhất một nguyên lý; slide từng lỗ hổng ghi rõ nguyên lý nào. Ví dụ trên EShop (đã kiểm trong code) ở User_Guide §1.2: Đọc được mọi đơn hàng không cần đăng nhập (confidentiality), checkout lưu tổng tiền client gửi (integrity), khóa JWT viết cứng (authentication), không route nào kiểm role (authorization), không log sự kiện bảo mật (non-repudiation)."),
  },
  {
    layout: "grid", section: BG, cols: 4, iconSize: 0.7,
    kicker: T("Background | Approaches", "Kiến thức chung | Hướng tiếp cận"),
    title: T("Four approaches, each with a blind spot", "Bốn hướng kiểm thử, mỗi hướng một điểm mù"),
    items: [
      { icon: "FaCode", tone: "teal", head: T("SAST", "SAST"), lines: T(["Reads source code without running it", "**Blind to:** Business rules", "**Tool:** Semgrep"], ["Đọc mã nguồn khi chưa chạy", "**Điểm mù:** Quy tắc nghiệp vụ", "**Tool:** Semgrep"]) },
      { icon: "FaGlobe", tone: "teal", head: T("DAST", "DAST"), lines: T(["Sends requests to the running app", "**Blind to:** Pages it never reaches", "**Tool:** OWASP ZAP"], ["Gửi request tới app đang chạy", "**Điểm mù:** Trang không đi tới được", "**Tool:** OWASP ZAP"]) },
      { icon: "FaMicrochip", tone: "slate", head: T("IAST", "IAST"), lines: T(["Watches from inside the running app", "**Blind to:** Code that never runs", "**Not used here**"], ["Theo dõi từ bên trong app đang chạy", "**Điểm mù:** Code không được chạy tới", "**Chỉ giới thiệu**"]) },
      { icon: "FaBoxOpen", tone: "slate", head: T("SCA", "SCA"), lines: T(["Checks third-party libraries for known CVEs", "**Blind to:** Bugs in our own code", "**Only mentioned**"], ["Kiểm thư viện bên thứ ba và CVE đã biết", "**Điểm mù:** Lỗi trong code tự viết", "**Chỉ giới thiệu**"]) },
    ],
    takeaway: T("AI does not replace them: It reads their output, and must be checked like any tool.", "AI không thay các hướng này: AI đọc kết quả của chúng, và cũng phải được kiểm lại."),
    notes: T("SCA example: npm audit. The bugs in our scope are all in EShop's own code, so SCA is not a source for them. Source: User_Guide §1.3, §1.4; lecture S11.1.",
      "Ví dụ SCA: npm audit. Các lỗi trong phạm vi của nhóm đều nằm trong code của EShop, nên SCA không phải nguồn tìm ra chúng. Nguồn: User_Guide §1.3, §1.4; bài giảng S11.1."),
  },
  {
    layout: "cards", section: BG,
    kicker: T("Background | Triage", "Kiến thức chung | Triage"),
    title: T("Three labels for every tool result", "Ba nhãn cho mỗi kết quả của tool"),
    cards: [
      { tone: "teal", icon: "FaCircleCheck", head: T("REAL", "REAL"), lines: T(["The bug is really in the code", "Prove it with a PoC, then fix it"], ["Lỗi có thật trong code", "Chứng minh bằng PoC rồi sửa"]) },
      { tone: "orange", icon: "FaCircleXmark", head: T("FALSE POSITIVE", "FALSE POSITIVE"), lines: T(["The tool is wrong: The code has no such bug", "Write down why, do not fix"], ["Tool báo nhầm: Code không có lỗi đó", "Ghi lý do, không sửa"]) },
      { tone: "slate", icon: "FaCircleQuestion", head: T("NEED MORE INFO", "NEED MORE INFO"), lines: T(["Not enough evidence to decide", "Say what is missing, then go and look"], ["Chưa đủ bằng chứng để kết luận", "Ghi rõ thiếu gì, rồi đi xem tiếp"]) },
    ],
    notes: T("Triage = deciding which label each finding gets, with a reason that quotes the code. Our reference labels follow the categories of NIST SP 500-297 (real, not a bug, unknown, real but insignificant). The same three labels are used for the AI prompt and for the class activity. Source: User_Guide §1.1, §4.4; scripts/ai_triage/reference_labels.md.",
      "Triage = quyết định mỗi finding mang nhãn nào, kèm lý do trích code. Nhãn tham chiếu của nhóm theo các nhóm của NIST SP 500-297 (thật, không phải lỗi, chưa rõ, thật nhưng không đáng kể). Ba nhãn này dùng cho cả prompt AI và activity trên lớp. Nguồn: User_Guide §1.1, §4.4; scripts/ai_triage/reference_labels.md."),
  },
  {
    layout: "pills", section: BG,
    kicker: T("Background | OWASP Top 10:2025", "Kiến thức chung | OWASP Top 10:2025"),
    title: T("OWASP Top 10:2025: We cover five items", "OWASP Top 10:2025: Nhóm phụ trách năm mục"),
    tag: T("Group05", "Group05"),
    items: [
      { code: "A01", on: true, text: T("Broken Access Control", "Broken Access Control") },
      { code: "A02", text: T("Security Misconfiguration", "Security Misconfiguration") },
      { code: "A03", text: T("Software Supply Chain Failures", "Software Supply Chain Failures") },
      { code: "A04", text: T("Cryptographic Failures", "Cryptographic Failures") },
      { code: "A05", on: true, text: T("Injection", "Injection") },
      { code: "A06", on: true, text: T("Insecure Design", "Insecure Design") },
      { code: "A07", text: T("Authentication Failures", "Authentication Failures") },
      { code: "A08", text: T("Software or Data Integrity Failures", "Software or Data Integrity Failures") },
      { code: "A09", on: true, text: T("Security Logging and Alerting Failures", "Security Logging and Alerting Failures") },
      { code: "A10", on: true, text: T("Mishandling of Exceptional Conditions", "Mishandling of Exceptional Conditions") },
    ],
    takeaway: T("Since 2025, SSRF is part of A01. We also check it on its own.", "Từ bản 2025, SSRF nằm trong A01. Nhóm kiểm riêng cả mục này."),
    notes: T("Names checked on https://top10.owasp.org/2025 (06/11/2026). The other T09 group covers A02, A03, A04, A07, A08 (split agreed on 06/10/2026).",
      "Tên các mục kiểm trên https://top10.owasp.org/2025 (06/11/2026). Nhóm T09 kia phụ trách A02, A03, A04, A07, A08 (chia việc chốt ngày 06/10/2026)."),
  },
];

const semgrep = [
  {
    layout: "section", num: 2, section: T("Semgrep", "Semgrep"),
    kicker: T("Part 2", "Phần 2"),
    title: T("Semgrep", "Semgrep"),
    tagline: T("SAST: Read the code without running the app", "SAST: Đọc code mà không cần chạy app"),
    notes: T("Sources for the whole chapter: User_Guide §2.2, §3.1, §4.1, §4.2, §5; scripts/semgrep_eshop_rules.yaml; scripts/tests/.",
      "Nguồn của cả chương: User_Guide §2.2, §3.1, §4.1, §4.2, §5; scripts/semgrep_eshop_rules.yaml; scripts/tests/."),
  },
  {
    layout: "cards", section: T("Semgrep", "Semgrep"),
    kicker: T("Semgrep | What it is", "Semgrep | Là gì"),
    title: T("Fast on code patterns, blind to business rules", "Giỏi tìm mẫu code, mù với quy tắc nghiệp vụ"),
    cards: [
      { tone: "teal", icon: "FaEye", head: T("Sees", "Thấy được"), lines: T(
        ["Dangerous code patterns: SQL built from strings, unsafe HTML, secrets in the code", "The exact file and line of each problem", "The whole codebase without running the app, on every commit"],
        ["Mẫu code nguy hiểm: SQL ghép từ chuỗi, HTML không an toàn, mật khẩu viết trong code", "Đúng file và dòng của từng chỗ lỗi", "Cả codebase mà không cần chạy app, ở mỗi lần commit"]) },
      { tone: "orange", icon: "FaEyeSlash", head: T("Cannot see", "Không thấy"), lines: T(
        ["Business rules, e.g. \"the server must compute the total\"", "Code that is missing, e.g. no log, no permission check", "Bugs that no rule describes"],
        ["Quy tắc nghiệp vụ, ví dụ \"server phải tự tính tổng tiền\"", "Code bị thiếu, ví dụ không ghi log, không kiểm quyền", "Lỗi mà chưa rule nào mô tả"]) },
    ],
    notes: T("Semgrep is static analysis (SAST): it reads source code without running the app and reports code that matches a rule. A rule is a pattern over the code's syntax tree plus a message; a ruleset is a named group of rules from the Semgrep registry (for example p/owasp-top-ten). Each match is a finding: rule id, file:line, matched code. Speed: through Docker Desktop on Windows one scan of EShop took 2.5 to 3 minutes (13/11/2026), so do not promise seconds. Source: User_Guide §1.3, §2.2, §3.1.",
      "Semgrep là phân tích tĩnh (SAST): đọc mã nguồn mà không chạy app, báo những đoạn code khớp một rule. Rule là một mẫu so trên cây cú pháp của code kèm thông báo; ruleset là nhóm rule có tên trong registry của Semgrep (ví dụ p/owasp-top-ten). Mỗi chỗ khớp là một finding: rule id, file:dòng, đoạn code khớp. Tốc độ: Qua Docker Desktop trên Windows, một lần quét EShop mất 2,5 đến 3 phút (13/11/2026), nên đừng hứa vài giây. Nguồn: User_Guide §1.3, §2.2, §3.1."),
  },
  {
    layout: "steps", section: T("Semgrep", "Semgrep"),
    kicker: T("Semgrep | Hands-on", "Semgrep | Làm thử"),
    title: T("Three steps: Install, scan, read", "Ba bước: Cài, quét, đọc kết quả"),
    steps: [
      { icon: "FaDocker", head: T("Install", "Cài"), cmd: "docker run --rm\n semgrep/semgrep:1.180.0\n semgrep --version", text: T("Use the Docker image, with a fixed version", "Dùng Docker image, ghim một phiên bản") },
      { icon: "FaMagnifyingGlass", head: T("Scan", "Quét"), cmd: "semgrep scan\n --config p/owasp-top-ten\n eshop-sut/backend ...", text: T("Run a ruleset over the source folders", "Chạy một ruleset trên các thư mục mã nguồn") },
      { icon: "FaFileLines", head: T("Read", "Đọc"), cmd: "rule id\nfile:line\nmatched code", text: T("Open each line in the code before you believe it", "Mở đúng dòng đó trong code rồi mới tin") },
    ],
    notes: T("Full scan command (Git Bash, repo root): MSYS_NO_PATHCONV=1 docker run --rm -v \"$(pwd -W):/src\" -w /src semgrep/semgrep:1.180.0 semgrep scan --config p/owasp-top-ten eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin. MSYS_NO_PATHCONV and pwd -W stop Git Bash from rewriting the paths. Pin the version so the whole team gets the same findings. If Docker says 'failed to connect to the docker API', start Docker Desktop. Without Docker: python -m pip install semgrep. Source: User_Guide §2.2, §3.1, §6.",
      "Lệnh quét đầy đủ (Git Bash, thư mục gốc repo): MSYS_NO_PATHCONV=1 docker run --rm -v \"$(pwd -W):/src\" -w /src semgrep/semgrep:1.180.0 semgrep scan --config p/owasp-top-ten eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin. MSYS_NO_PATHCONV và pwd -W để Git Bash không tự đổi đường dẫn. Ghim phiên bản để cả nhóm ra cùng kết quả. Lỗi 'failed to connect to the docker API': mở Docker Desktop. Không có Docker: python -m pip install semgrep. Nguồn: User_Guide §2.2, §3.1, §6."),
  },
  {
    layout: "images", section: T("Semgrep", "Semgrep"),
    kicker: T("Semgrep | Real result", "Semgrep | Kết quả thật"),
    title: T("The OWASP ruleset flagged only a hardcoded key", "Ruleset OWASP chỉ báo một khóa viết cứng"),
    images: [
      { file: "semgrep_owasp_finding.png", px: [1020, 365], w: 8.6, marks: [[10, 10, 165, 45], [478, 108, 192, 26]],
        caption: T("Each finding: rule, file, line, code", "Mỗi finding: rule, file, dòng, code") },
      { file: "semgrep_owasp_summary.png", px: [820, 245], w: 6.9, marks: [[10, 88, 260, 26], [10, 128, 230, 26]],
        caption: T("Every file was read. No SQL injection, no XSS reported", "Đọc hết mọi file. Không báo SQL injection, không báo XSS") },
    ],
    notes: T("Crops of the real screenshot admin/weekly/W04/23120017/02_semgrep_scan_summary.png (16/10/2026). The 3 findings are all hardcoded-jwt-secret (server.js:51, :105, test_profile.js:4), one root cause. None of the 7 in-scope A05/A10 bugs was reported although parsed lines are ~100%: '0 findings' never means '0 bugs'. Source: User_Guide §3.1.",
      "Cắt từ ảnh chụp thật admin/weekly/W04/23120017/02_semgrep_scan_summary.png (16/10/2026). Cả 3 finding đều là hardcoded-jwt-secret (server.js:51, :105, test_profile.js:4), cùng một gốc lỗi. Không lỗi nào trong 7 lỗi A05/A10 được báo dù parsed lines ~100%: '0 finding' không có nghĩa là '0 lỗi'. Nguồn: User_Guide §3.1."),
  },
  {
    layout: "terminal", section: T("Semgrep", "Semgrep"),
    kicker: T("Semgrep | Custom rules", "Semgrep | Tự viết rule"),
    title: T("Our own rules catch what the ruleset missed", "Tự viết rule: bắt được lỗi mà ruleset bỏ sót"),
    blocks: [
      { size: 18, lines: [
        "│ 20 Code Findings │",
        "",
        "   ❯❯❱ scripts.eshop-sqli-template-string",
        "          144┆ const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;",
        "   ...",
        "   ❯❯❱ scripts.eshop-xss-dangerously-set-innerhtml",
        "          801┆   dangerouslySetInnerHTML={{",
      ], mark: ["20 Code Findings"] },
    ],
    stats: [
      { value: "1", tone: "brick", label: T("SQL injection", "Lỗi SQL injection") },
      { value: "4", tone: "orange", label: T("Unsafe HTML outputs (XSS)", "Chỗ in HTML không an toàn (XSS)") },
      { value: "15", tone: "teal", label: T("Places that leak the SQL error", "Chỗ lộ thông báo lỗi SQL") },
    ],
    notes: T("Excerpt of the saved output admin/weekly/W05/23120017/semgrep_custom_rules.txt (lines 4, 22, 28, 59, 67; other findings skipped). Rules in scripts/semgrep_eshop_rules.yaml: eshop-sqli-template-string (server.js:144), eshop-xss-dangerously-set-innerhtml (App.jsx:27, Home.jsx:64, 71, admin App.jsx:801; constants are excluded with pattern-not, which grep cannot do), eshop-sql-error-leak (15 places). The public ruleset found 0 of these. Two bugs still need code review: CSV import without a transaction, ignored errors. Semgrep prints the JSX element from its first line (799, 68); the sink is on 801, 71. Data-driven check of the rules: semgrep --test on labelled lines, 2/2 and 1/1 passed (run one file per command). Checkpoint: adding --error makes the scan exit with code 1 when a rule matches, so CI blocks the merge. Source: User_Guide §4.1, §4.2; scripts/tests/.",
      "Trích từ output đã lưu admin/weekly/W05/23120017/semgrep_custom_rules.txt (dòng 4, 22, 28, 59, 67; bỏ qua các finding khác). Rule trong scripts/semgrep_eshop_rules.yaml: eshop-sqli-template-string (server.js:144), eshop-xss-dangerously-set-innerhtml (App.jsx:27, Home.jsx:64, 71, admin App.jsx:801; loại hằng bằng pattern-not, việc grep không làm được), eshop-sql-error-leak (15 chỗ). Ruleset công khai tìm ra 0 lỗi trong số này. Hai lỗi vẫn phải đọc code: import CSV không transaction, bỏ qua lỗi. Semgrep in element JSX từ dòng đầu của nó (799, 68); sink nằm ở dòng 801, 71. Kiểm rule kiểu data-driven: semgrep --test trên các dòng có nhãn, 2/2 và 1/1 passed (mỗi lệnh chạy một file). Checkpoint: Thêm --error thì lệnh quét trả exit code 1 khi có rule khớp, nên CI chặn merge. Nguồn: User_Guide §4.1, §4.2; scripts/tests/."),
  },
  {
    layout: "cards", headSize: 20, size: 18, section: T("Semgrep", "Semgrep"),
    kicker: T("Semgrep | Failure modes", "Semgrep | Failure modes"),
    title: T("When Semgrep results can mislead", "Khi nào kết quả Semgrep dễ gây hiểu lầm"),
    cards: [
      { tone: "orange", icon: "FaTriangleExclamation", head: T("Misleading ruleset names", "Tên ruleset không nói lên độ phủ"), lines: T(
        ["The OWASP ruleset found 0 of the 7 A05/A10 bugs", "Only the Express ruleset found the SQL injection", "**Guard:** Several rulesets and our own rules"],
        ["Ruleset OWASP tìm ra 0 trong 7 lỗi A05/A10", "Chỉ ruleset Express tìm ra lỗi SQL injection", "**Cách phòng:** Chạy nhiều ruleset, tự viết rule"]) },
      { tone: "brick", icon: "FaLayerGroup", head: T("Findings are not bugs", "Số finding không phải số lỗi"), lines: T(
        ["9 real findings came from 3 bugs; 7 were the same key", "One rule put the key on the wrong line", "**Guard:** Group by root cause, open the code"],
        ["9 finding thật chỉ từ 3 lỗi; 7 cùng một khóa", "Một rule báo khóa ở sai dòng", "**Cách phòng:** Gộp theo gốc lỗi, mở code kiểm"]) },
      { tone: "slate", icon: "FaCircleXmark", head: T("False alarms without context", "Báo nhầm vì thiếu ngữ cảnh"), lines: T(
        ["CSRF reported, but the token is in a header", "Timing attack reported on `token == null`", "**Guard:** Check the attack's precondition"],
        ["Báo CSRF, nhưng token gửi trong header", "Báo timing attack ở `token == null`", "**Cách phòng:** Kiểm điều kiện của kiểu tấn công"]) },
    ],
    notes: T("All three come from User_Guide §5 (Failure Modes): left = rows 1 and 3 (p/owasp-top-ten 0/7 in-scope A05/A10 bugs although the sink files parsed at ~100%; server.js:144 found only by p/expressjs; none of the 13 rulesets reported the 4 dangerouslySetInnerHTML uses); middle = row 4 (13 findings: 9 real but only 3 root causes, 7 of them the same hardcoded JWT key; one rule reported the key at server.js:5–66 although it is on line 9); right = row 5 (CSRF rule although the token travels in the Authorization header, server.js:7; timing-attack rule on token == null, server.js:103). Rows 6 and 7 (silent on business logic, missing code is never reported) also apply to Semgrep: see the A06 and A09 slides and the summary table.",
      "Cả ba lấy từ User_Guide §5 (Failure Modes): trái = dòng 1 và 3 (p/owasp-top-ten ra 0/7 lỗi A05/A10 trong phạm vi dù file sink được parse ~100%; server.js:144 chỉ p/expressjs tìm ra; không ruleset nào trong 13 báo 4 chỗ dangerouslySetInnerHTML); giữa = dòng 4 (13 finding: 9 thật nhưng chỉ 3 gốc lỗi, 7 cùng khóa JWT viết cứng; một rule báo khóa ở server.js:5–66 trong khi khóa ở dòng 9); phải = dòng 5 (rule CSRF dù token gửi trong header Authorization, server.js:7; rule timing attack ở token == null, server.js:103). Dòng 6 và 7 (im lặng với logic nghiệp vụ, không báo code bị thiếu) cũng đúng với Semgrep: xem slide A06, A09 và bảng tổng kết."),
  },
];


const ZAP = T("OWASP ZAP", "OWASP ZAP");
const zap = [
  {
    layout: "section", num: 3, section: ZAP,
    kicker: T("Part 3", "Phần 3"),
    title: T("OWASP ZAP", "OWASP ZAP"),
    tagline: T("DAST: Send requests to the running app", "DAST: Gửi request tới app đang chạy"),
    notes: T("Sources for the whole chapter: User_Guide §2.3, §3.2, §4.3, §4.5.2, §5, §6; scripts/zap/.",
      "Nguồn của cả chương: User_Guide §2.3, §3.2, §4.3, §4.5.2, §5, §6; scripts/zap/."),
  },
  {
    layout: "cards", section: ZAP,
    kicker: T("OWASP ZAP | What it is", "OWASP ZAP | Là gì"),
    title: T("Sees real responses, not who may do what", "Thấy response thật, không biết ai được làm gì"),
    cards: [
      { tone: "teal", icon: "FaEye", head: T("Sees", "Thấy được"), lines: T(
        ["Real responses: headers, cookies, CORS, error pages", "Replays a request as guest, user or admin", "Runs again and again as a regression test"],
        ["Response thật: Header, cookie, CORS, trang lỗi", "Gửi lại request với vai khách, user, admin", "Chạy lại nhiều lần như một bộ test hồi quy"]) },
      { tone: "orange", icon: "FaEyeSlash", head: T("Cannot see", "Không thấy"), lines: T(
        ["Pages the spider never reaches, e.g. behind a login", "Access-control bugs, unless told the right answer", "Anything while the app is not running"],
        ["Trang spider không đi tới, ví dụ phải đăng nhập", "Lỗi phân quyền, nếu không được cho biết câu trả lời đúng", "Bất cứ gì khi app không chạy"]) },
    ],
    notes: T("ZAP sits between the client and the running app as an HTTP proxy: it finds URLs (spider; a React single-page app needs the AJAX spider), checks responses (passive scan, safe anywhere), can send attack payloads (active scan), and reports alerts (rule id, risk, CWE, URL, evidence: always open the evidence). The Automation Framework runs a YAML plan of jobs without a UI. ZAP never reads source code. Source: User_Guide §1.3, §2.3.",
      "ZAP đứng giữa client và app đang chạy như một HTTP proxy: Tìm URL (spider; app React một trang cần AJAX spider), kiểm response (passive scan, chạy ở đâu cũng an toàn), có thể gửi payload tấn công (active scan), và báo alert (rule id, mức rủi ro, CWE, URL, evidence: luôn mở evidence ra xem). Automation Framework chạy một plan YAML gồm các job, không cần giao diện. ZAP không đọc mã nguồn. Nguồn: User_Guide §1.3, §2.3."),
  },
  {
    layout: "steps", section: ZAP,
    kicker: T("OWASP ZAP | Hands-on", "OWASP ZAP | Làm thử"),
    title: T("Three steps: Install, baseline, read", "Ba bước: Cài, quét baseline, đọc report"),
    steps: [
      { icon: "FaDocker", head: T("Install", "Cài"), cmd: "docker pull\n ghcr.io/zaproxy/\n zaproxy:stable", text: T("The image has every add-on we use", "Image có sẵn mọi add-on cần dùng") },
      { icon: "FaSpider", head: T("Baseline", "Quét"), cmd: "zap-baseline.py\n -t http://localhost:3000\n    /api/products -I", text: T("Spider + passive scan, no attacks", "Spider + passive scan, không tấn công") },
      { icon: "FaFileLines", head: T("Read", "Đọc"), cmd: "risk level\nalert name\nevidence", text: T("Open the evidence before you believe it", "Mở evidence ra xem rồi mới tin") },
    ],
    notes: T("Full command (Git Bash, backend running): docker run --rm --network host -v \"$PWD\":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://localhost:3000/api/products -I -r zap_baseline_api.html -J zap_baseline_api.json -w zap_baseline_api.md. Web shop: -t http://localhost:5173 -j (AJAX spider). -I: exit 0 when there are only warnings. The ZAP commands were run on Linux only. Windows (Git Bash, not tested yet): prefix MSYS_NO_PATHCONV=1 and mount \"$(pwd -W)\" instead of \"$PWD\"; Docker Desktop does not route --network host to localhost by default, so use host.docker.internal. Version check: zap.sh -cmd -version → 2.17.0. The API target is /api/products because the backend has no route at /. For a live demo: ZAP Desktop (Java 17+), Quick Start → Manual Explore, every request appears in History. Source: User_Guide §2.3, §3.2, §6.",
      "Lệnh đầy đủ (Git Bash, backend đang chạy): docker run --rm --network host -v \"$PWD\":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://localhost:3000/api/products -I -r zap_baseline_api.html -J zap_baseline_api.json -w zap_baseline_api.md. Web shop: -t http://localhost:5173 -j (AJAX spider). -I: Exit code 0 khi chỉ có cảnh báo. Lệnh ZAP mới chạy trên Linux. Windows (Git Bash, chưa chạy thử): Thêm MSYS_NO_PATHCONV=1 và mount \"$(pwd -W)\" thay cho \"$PWD\"; Docker Desktop mặc định không cho --network host gọi tới localhost, nên dùng host.docker.internal. Kiểm phiên bản: zap.sh -cmd -version → 2.17.0. Target API là /api/products vì backend không có route ở /. Cho live demo: ZAP Desktop (Java 17+), Quick Start → Manual Explore, mọi request hiện trong tab History. Nguồn: User_Guide §2.3, §3.2, §6."),
  },
  {
    layout: "images", section: ZAP,
    kicker: T("OWASP ZAP | Real result", "OWASP ZAP | Kết quả thật"),
    title: T("Baseline: Header warnings, no access bugs", "Baseline chỉ báo header, bỏ sót lỗi phân quyền"),
    images: [
      { file: "zap_web_alerts.png", px: [1020, 264], w: 8.4,
        caption: T("Web shop: 10 alert types, none High, none about access", "Web shop: 10 loại alert, không có High, không loại nào về phân quyền") },
      { file: "zap_api_alerts.png", px: [1020, 168], w: 8.4,
        caption: T("API: 6 alert types, all about HTTP headers", "API: 6 loại alert, đều nói về header HTTP") },
    ],
    notes: T("Crops of the real reports report/img/zap/03_zap_report_web.png and 04_zap_report_api.png (ZAP 2.17.0, 15/10/2026). Web summary: High 0, Medium 2, Low 4, Informational 4; API summary: High 0, Medium 2, Low 3, Informational 1. True positives checked with curl -I: Access-Control-Allow-Origin: *, X-Powered-By: Express, missing security headers. Web baseline (:5173): 45 URLs, 9 WARN, Medium for missing CSP and anti-clickjacking header. False positives (3/16): ?token= in Vite's hot-reload WebSocket, suspicious comments and timestamps inside node_modules. Missed: all 5 access-control bugs; the API spider only reached /, /api, /api/products. Source: User_Guide §3.2; admin/weekly/W04/23120046/zap_triage.md.",
      "Cắt từ report thật report/img/zap/03_zap_report_web.png và 04_zap_report_api.png (ZAP 2.17.0, 15/10/2026). Tóm tắt web: High 0, Medium 2, Low 4, Informational 4; API: High 0, Medium 2, Low 3, Informational 1. True positive đã kiểm bằng curl -I: Access-Control-Allow-Origin: *, X-Powered-By: Express, thiếu các header bảo mật. Baseline web (:5173): 45 URL, 9 WARN, Medium vì chưa đặt CSP và header chống clickjacking. False positive (3/16): ?token= trong WebSocket hot-reload của Vite, \"suspicious comments\" và \"timestamp\" trong node_modules. Bỏ sót: Cả 5 lỗi phân quyền; spider API chỉ tới được /, /api, /api/products. Nguồn: User_Guide §3.2; admin/weekly/W04/23120046/zap_triage.md."),
  },
  {
    layout: "images", section: ZAP,
    kicker: T("OWASP ZAP | Checkpoints", "OWASP ZAP | Checkpoint"),
    title: T("Checkpoint: Write down the safe answer", "Checkpoint: Ghi sẵn câu trả lời an toàn"),
    images: [
      { label: T("Plan (YAML): A normal user asks for the admin's user list", "Plan (YAML): User thường xin danh sách user của admin"), size: 18, lines: [
        "- name: STT1 admin users list with user token",
        "  url: http://localhost:3000/api/admin/users",
        "  method: GET",
        "  headers:",
        "    - \"Authorization:Bearer ${USER_TOKEN}\"",
        "  responseCode: 403",
      ], mark: ["responseCode: 403"] },
      { file: "zap_a01_checkpoint_one.png", px: [655, 19], w: 11.0, cap: "above", marks: [[378, 0, 274, 19]],
        caption: T("On EShop: Expected 403, received 200", "Trên EShop: Mong đợi 403, nhận về 200") },
    ],
    notes: T("One command with the backend running, from the repo root: scripts/zap/run_a01.sh eshop-sut /tmp/zap_run (the second argument keeps the output out of scripts/zap/out/, where the saved before and after runs are). It needs bash, curl, python3, node and Docker; tested on Linux only, and the plan has localhost written in it (on Docker Desktop see the install slide). It resets the database, logs in as admin and test, creates test orders, runs the plan scripts/zap/a01_access_control.yaml, prints a summary and resets the database again. Each request carries responseCode, the answer a secure server must give (401 no login, 403 wrong role, 404 not your object, 400 forbidden field). Screenshot: first lines of report/img/a01/01_zap_a01_checkpoints.png (16/10/2026). Source: User_Guide §4.3.",
      "Một lệnh khi backend đang chạy, ở thư mục gốc repo: scripts/zap/run_a01.sh eshop-sut /tmp/zap_run (tham số thứ hai để output không ghi vào scripts/zap/out/, nơi lưu sẵn lần chạy trước và sau khi sửa). Cần bash, curl, python3, node và Docker; mới chạy trên Linux, và plan ghi cứng localhost (với Docker Desktop xem slide cài đặt). Script tạo lại database, đăng nhập admin và test, tạo các đơn hàng test, chạy plan scripts/zap/a01_access_control.yaml, in tóm tắt rồi tạo lại database. Mỗi request mang responseCode, câu trả lời mà server an toàn phải đưa ra (401 chưa đăng nhập, 403 sai vai trò, 404 không phải đối tượng của mình, 400 trường bị cấm). Ảnh: Các dòng đầu của report/img/a01/01_zap_a01_checkpoints.png (16/10/2026). Nguồn: User_Guide §4.3."),
  },
  {
    layout: "cards", headSize: 20, size: 18, section: ZAP,
    kicker: T("OWASP ZAP | Failure modes", "OWASP ZAP | Failure modes"),
    title: T("When ZAP results can mislead", "Khi nào kết quả ZAP dễ gây hiểu lầm"),
    cards: [
      { tone: "orange", icon: "FaShieldHalved", head: T("A clean report, an open app", "Report sạch, app vẫn có lỗi"), lines: T(
        ["The baseline reported no access-control bug", "All 5 access-control bugs were exploitable", "**Guard:** Checkpoints with a second identity"],
        ["Baseline không báo lỗi phân quyền nào", "Cả 5 lỗi phân quyền đều khai thác được", "**Cách phòng:** Checkpoint với danh tính thứ hai"]) },
      { tone: "brick", icon: "FaRoute", head: T("Never reaches the business flows", "Không đi tới luồng nghiệp vụ"), lines: T(
        ["The baseline sends only GET requests, without login", "It never tried checkout or coupons", "**Guard:** Compare the requirements with the code"],
        ["Baseline chỉ gửi GET, không đăng nhập", "Chưa từng thử checkout hay coupon", "**Cách phòng:** Đối chiếu yêu cầu với code"]) },
      { tone: "slate", icon: "FaBan", head: T("A plan that checked nothing", "Plan chạy mà không kiểm gì"), lines: T(
        ["Every logged-in request got 403, so it looked safe", "ZAP sent the text `${USER_TOKEN}`, not the token", "**Guard:** One valid request must get 200"],
        ["Mọi request có đăng nhập đều nhận 403, trông như an toàn", "ZAP gửi nguyên chuỗi `${USER_TOKEN}`, không phải token", "**Cách phòng:** Một request hợp lệ phải nhận 200"]) },
    ],
    notes: T("Left: User_Guide §3.2 and §4.5.2 step 7 (baseline 0 of 5 A01 bugs; the API spider only reached /, /api, /api/products). Middle: §5 row 6 (the baseline sent only GET requests without login, so it never reached checkout or coupon flows; the four coupon flaws and the client-trusted total were still real). Right: §4.3 warning box and §6 (ZAP does not expand ${VAR} inside headers:; run_a01.sh fills a temporary copy; positive controls GET /api/users/me → 200 and the test user's own orders → 200). Also in §4.3: a checkpoint only compares status codes, so a 403 that still writes data would pass; the password rule only matches the exact key \"password\".",
      "Trái: User_Guide §3.2 và §4.5.2 bước 7 (baseline 0/5 lỗi A01; spider API chỉ tới /, /api, /api/products). Giữa: §5 dòng 6 (baseline chỉ gửi GET không đăng nhập, nên không tới luồng checkout hay coupon; bốn lỗi coupon và lỗi tin tổng tiền client vẫn có thật). Phải: Khung cảnh báo §4.3 và §6 (ZAP không thay ${VAR} trong headers:; run_a01.sh điền vào bản sao tạm; đối chứng dương GET /api/users/me → 200 và đơn của chính user test → 200). Thêm ở §4.3: Checkpoint chỉ so mã trạng thái, nên một 403 mà vẫn ghi dữ liệu sẽ qua; rule password chỉ khớp đúng khóa \"password\"."),
  },
];

const AI = T("AI", "AI");
const ai = [
  {
    layout: "section", num: 4, section: AI,
    kicker: T("Part 4", "Phần 4"),
    title: T("AI (Claude)", "AI (Claude)"),
    tagline: T("Reads tool output with the code, then gets checked", "Đọc kết quả của tool kèm code, rồi phải được kiểm lại"),
    notes: T("Main AI: Claude (Claude Code), compared with ChatGPT and Gemini on the same prompt. Sources: User_Guide §2.4, §3.3, §4.4, §5; scripts/ai_prompt_template.md; scripts/ai_triage/.",
      "AI chính: Claude (Claude Code), so sánh với ChatGPT và Gemini trên cùng một prompt. Nguồn: User_Guide §2.4, §3.3, §4.4, §5; scripts/ai_prompt_template.md; scripts/ai_triage/."),
  },
  {
    layout: "cards", section: AI,
    kicker: T("AI | What it is", "AI | Là gì"),
    title: T("Fast at triage, proves nothing by itself", "Nhanh khi phân loại, chưa chứng minh được gì"),
    cards: [
      { tone: "teal", icon: "FaRobot", head: T("Can do", "Làm được"), lines: T(
        ["Label each finding, quoting the exact line", "Compare code with a written requirement", "Draft a PoC request or a fix"],
        ["Gán nhãn từng finding, trích đúng dòng code", "Đối chiếu code với yêu cầu viết sẵn", "Soạn nháp request PoC hoặc bản sửa"]) },
      { tone: "orange", icon: "FaEyeSlash", head: T("Cannot do", "Không làm được"), lines: T(
        ["See code we did not give it", "Prove anything: Every label is a guess until checked", "Replace the scanner: It reads the scanner's output"],
        ["Thấy phần code không được đưa vào", "Chứng minh: Mọi nhãn chỉ là giả thuyết tới khi được kiểm", "Thay tool quét: AI đọc output của tool quét"]) },
    ],
    notes: T("Four reusable prompts in scripts/ai_prompt_template.md: A = triage, B = PoC draft, C = fix draft, D = business-logic review. Input = finding + real code with file:line (without login, Semgrep JSON replaces the code with \"requires login\", so the code is copied back in). Before scoring the AI, a human labels the same findings (reference labels). Use AI right after a scan, and for business rules where Semgrep and ZAP are silent. Source: User_Guide §1.4, §2.4, §4.4.",
      "Bốn prompt dùng lại trong scripts/ai_prompt_template.md: A = triage, B = nháp PoC, C = nháp fix, D = review logic nghiệp vụ. Input = finding + code thật kèm file:line (khi không đăng nhập, JSON của Semgrep thay code bằng \"requires login\", nên phải chép code vào lại). Trước khi chấm AI, người gán nhãn cho cùng các finding đó (nhãn tham chiếu). Dùng AI ngay sau khi quét, và cho quy tắc nghiệp vụ, chỗ Semgrep và ZAP im lặng. Nguồn: User_Guide §1.4, §2.4, §4.4."),
  },
  {
    layout: "steps", section: AI,
    kicker: T("AI | Hands-on", "AI | Làm thử"),
    title: T("Three steps: Scan, build input, prompt", "Ba bước: Quét, tạo input, gửi prompt"),
    steps: [
      { icon: "FaMagnifyingGlass", head: T("Scan", "Quét"), cmd: "semgrep scan\n --config p/$rs --json\n # 13 rulesets", text: T("One JSON file per ruleset", "Mỗi ruleset một file JSON") },
      { icon: "FaFileCode", head: T("Input", "Tạo input"), cmd: "python scripts/ai_triage/\n build_semgrep_input.py\n semgrep_*.json", text: T("Merge, dedupe, copy real code", "Gộp, bỏ trùng, chép code thật") },
      { icon: "FaComments", head: T("Prompt", "Gửi prompt"), cmd: T("Prompt A\n+ 13 findings\n→ new chat", "Prompt A\n+ 13 finding\n→ chat mới"), text: T("Save the prompt and answer verbatim", "Lưu nguyên văn prompt và câu trả lời") },
    ],
    notes: T("Scan loop (Git Bash): for rs in default eslint-plugin-security expressjs insecure-transport javascript jwt nodejsscan owasp-top-ten react secrets security-audit sql-injection xss; do MSYS_NO_PATHCONV=1 docker run --rm -v \"$(pwd -W):/src\" -w /src semgrep/semgrep:1.180.0 semgrep scan --config p/$rs --metrics=off --json -o $OUT/semgrep_$rs.json eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin; done. Input: python scripts/ai_triage/build_semgrep_input.py admin/weekly/W05/23120061/semgrep_*.json --out scripts/ai_triage/semgrep_13_findings_input.md → 13 unique findings F1 to F13, no human labels. Prompt A rules: use only the given code; if evidence is missing answer NEED MORE INFO and say what is missing; never invent CVEs, files or lines. Rules for us: no secrets, tokens or student IDs; at most ~20 findings per prompt. Sent verbatim: scripts/ai_triage/promptA_sent_verbatim.txt. Source: User_Guide §2.4, §3.3.",
      "Vòng quét (Git Bash): for rs in default eslint-plugin-security expressjs insecure-transport javascript jwt nodejsscan owasp-top-ten react secrets security-audit sql-injection xss; do MSYS_NO_PATHCONV=1 docker run --rm -v \"$(pwd -W):/src\" -w /src semgrep/semgrep:1.180.0 semgrep scan --config p/$rs --metrics=off --json -o $OUT/semgrep_$rs.json eshop-sut/backend eshop-sut/frontend-web eshop-sut/frontend-admin; done. Input: python scripts/ai_triage/build_semgrep_input.py admin/weekly/W05/23120061/semgrep_*.json --out scripts/ai_triage/semgrep_13_findings_input.md → 13 finding không trùng F1 đến F13, không có nhãn của người. Quy tắc trong Prompt A: Chỉ dùng code được đưa; thiếu bằng chứng thì trả NEED MORE INFO và nói thiếu gì; không bịa CVE, file, dòng. Quy tắc cho nhóm: Không dán secret, token, MSSV; mỗi prompt tối đa khoảng 20 finding. Nguyên văn đã gửi: scripts/ai_triage/promptA_sent_verbatim.txt. Nguồn: User_Guide §2.4, §3.3."),
  },
  {
    layout: "terminal", section: AI,
    kicker: T("AI | Real result", "AI | Kết quả thật"),
    title: T("Prompt A: 11/11 labels match ours", "Prompt A: 11/11 nhãn khớp với nhãn của người"),
    blocks: [
      { size: 18, lines: [
        "| F3 | FALSE POSITIVE | The visible auth reads a bearer token ...",
        "| F8 | FALSE POSITIVE | `if (token == null) return res.status(401)...` ...",
        "| F10 | REAL | `req.query.search` is put directly into SQL ...",
      ], mark: [["FALSE POSITIVE", 0], ["FALSE POSITIVE", 1], ["REAL", 2]] },
    ],
    stats: [
      { value: "11/11", tone: "teal", label: T("Labels that match the human reference", "Nhãn khớp với nhãn tham chiếu của người") },
      { value: "52 s", tone: "orange", label: T("For all 13 findings", "Cho cả 13 finding") },
      { value: "0", tone: "brick", label: T("Invented lines, files or CVEs", "Dòng, file hoặc CVE bịa ra") },
    ],
    notes: T("Excerpt of the verbatim answer scripts/ai_triage/promptA_claude_output.md §1 (rows F3, F8, F10, cut after the first words of the reason). F3: missing CSRF middleware, false positive because the token travels in the Authorization header, not a cookie. F8: timing attack, false positive because token == null compares with null. F10: tainted SQL string at server.js:144, real. F5 and F13 are 'real but insignificant' and not scored. The Human check column of the answer is the to-do list for the tester. Source: User_Guide §3.3; scripts/ai_triage/reference_labels.md; comparison_6_runs.md.",
      "Trích câu trả lời nguyên văn scripts/ai_triage/promptA_claude_output.md §1 (dòng F3, F8, F10, cắt sau vài chữ đầu của lý do). F3: Thiếu middleware CSRF, false positive vì token gửi trong header Authorization, không nằm trong cookie. F8: Timing attack, false positive vì token == null là so với null. F10: Chuỗi SQL bị nhiễm tại server.js:144, thật. F5 và F13 là \"thật nhưng không đáng kể\", không chấm. Cột Human check trong câu trả lời chính là danh sách việc tester phải làm. Nguồn: User_Guide §3.3; scripts/ai_triage/reference_labels.md; comparison_6_runs.md."),
  },
  {
    layout: "table", section: AI, colW: [0.52, 0.16, 0.16, 0.16], rowH: 0.62, size: 20,
    kicker: T("AI | Business rules", "AI | Quy tắc nghiệp vụ"),
    title: T("Prompt D finds 4 coupon bugs tools missed", "Prompt D tìm ra 4 lỗi coupon mà tool bỏ sót"),
    head: T(["Coupon bug", "Semgrep", "ZAP baseline", "AI (Prompt D)"], ["Lỗi coupon", "Semgrep", "ZAP baseline", "AI (Prompt D)"]),
    rows: T([
      ["#39 Minimum total uses > instead of >=", "✗", "✗", "✓"],
      ["#40 Wrong percentage discount formula", "✗", "✗", "✓"],
      ["#41 No login needed; usage counted by the client's user_id", "✗", "✗", "✓"],
      ["#42 The client records coupon usage itself", "✗", "✗", "✓"],
    ], [
      ["#39 Mức tối thiểu dùng > thay vì >=", "✗", "✗", "✓"],
      ["#40 Công thức giảm giá % sai", "✗", "✗", "✓"],
      ["#41 Không cần đăng nhập; đếm lượt theo user_id client gửi", "✗", "✗", "✓"],
      ["#42 Client tự ghi lượt dùng coupon", "✗", "✗", "✓"],
    ]),
    takeaway: T("Input: The coupon requirement and the coupon handlers only. About 40 seconds, no wrong claim.", "Input: Đoạn yêu cầu coupon và đúng các handler coupon. Khoảng 40 giây, không có nhận định sai."),
    notes: T("Input: requirement FR-09 (eshop-sut/README.md lines 110–138) + handlers server.js:362–454. Answer: scripts/ai_triage/promptD_fr09_claude_output.md. Scanners do not know the requirements; the prompt gives the AI the specification. Later runs on 06/11, one requirement per run: FR-08 + checkout → #38 (~27 s), FR-10 + cancel → #44 (but a code comment states the rule), FR-19 + admin delete → #43. Source: User_Guide §4.4 step 3, §5 row 6; docs/audit/A06_A09_SSRF_vi.md §1.4.",
      "Input: Yêu cầu FR-09 (eshop-sut/README.md dòng 110–138) + các handler server.js:362–454. Câu trả lời: scripts/ai_triage/promptD_fr09_claude_output.md. Tool quét không biết yêu cầu; prompt đưa cho AI đặc tả. Các lượt sau ngày 06/11, mỗi yêu cầu một lượt: FR-08 + checkout → #38 (~27 giây), FR-10 + hủy đơn → #44 (nhưng có comment trong code nói sẵn quy tắc), FR-19 + admin xóa user → #43. Nguồn: User_Guide §4.4 bước 3, §5 dòng 6; docs/audit/A06_A09_SSRF_vi.md §1.4."),
  },
  {
    layout: "images", section: AI,
    kicker: T("AI | Check with real requests", "AI | Kiểm bằng request thật"),
    title: T("Check the AI with real requests on EShop", "Kiểm lại AI bằng request thật trên EShop"),
    images: [
      { file: "a06_coupon_request.png", px: [1160, 26], w: 9.4, marks: [[890, 0, 262, 26]],
        caption: T("No login, total 500,000", "Không đăng nhập, tổng tiền 500.000") },
      { file: "a06_coupon_response.png", px: [535, 132], w: 6.2, marks: [[0, 52, 300, 52]],
        caption: T("The discount is negative: The total grows 10 times", "Giảm giá thành số âm: Tổng tiền tăng gấp 10") },
      { file: "a06_coupon_threshold.png", px: [1285, 50], w: 9.4, marks: [[0, 0, 100, 24]],
        caption: T("A total equal to the 300,000 minimum is rejected", "Tổng tiền đúng bằng mức tối thiểu 300.000 bị từ chối") },
    ],
    notes: T("Crops of real screenshots admin/weekly/W05/23120061/01_ and 02_ (PowerShell, EShop running locally, 23/10/2026). POST /api/apply-coupon {\"code\":\"SAVE10\",\"total_amount\":500000} without a token → success True, discount_amount -4500000, final_amount 5000000: confirms #40 (formula) and #41 (no login, no user_id). Same request with total_amount 300000 → HTTP 400: confirms #39. #42 was confirmed by reading the code, not by a request. Source: docs/audit/A06_A09_SSRF.md §1 (PoC table and commands).",
      "Cắt từ ảnh chụp thật admin/weekly/W05/23120061/01_ và 02_ (PowerShell, EShop chạy local, 23/10/2026). POST /api/apply-coupon {\"code\":\"SAVE10\",\"total_amount\":500000} không có token → success True, discount_amount -4500000, final_amount 5000000: Xác nhận #40 (công thức) và #41 (không đăng nhập, không user_id). Cùng request với total_amount 300000 → HTTP 400: Xác nhận #39. #42 được xác nhận bằng đọc code, không bằng request. Nguồn: docs/audit/A06_A09_SSRF.md §1 (bảng PoC và lệnh)."),
  },
  {
    layout: "table", section: AI, colW: [0.28, 0.12, 0.12, 0.12, 0.12, 0.12, 0.12], rowH: 0.6, size: 17,
    kicker: T("AI | Six runs", "AI | Sáu lần chạy"),
    title: T("Six runs: None reached an opposite verdict", "Sáu lần chạy: Không lần nào kết luận ngược"),
    head: T(["11 scored findings", "Claude", "Claude + skill", "ChatGPT 6 Plus", "ChatGPT Free", "Gemini 3.1 Pro", "Gemini 4 Argon"],
      ["11 finding được chấm", "Claude", "Claude + skill", "ChatGPT 6 Plus", "ChatGPT Free", "Gemini 3.1 Pro", "Gemini 4 Argon"]),
    rows: T([
      ["Agreement with reference", "11/11", "10/11", "10/11", "10/11", "10/11", "10/11"],
      ["Opposite verdicts", "0", "0", "0", "0", "0", "0"],
      ["Wrong OWASP 2025 / CWE pairs", "3", "n/a", "1", "9", "9", "1"],
      ["Invented lines, files or CVEs", "0", "0", "0", "0", "0", "0"],
    ], [
      ["Đồng thuận với tham chiếu", "11/11", "10/11", "10/11", "10/11", "10/11", "10/11"],
      ["Kết luận ngược", "0", "0", "0", "0", "0", "0"],
      ["Cặp OWASP 2025 / CWE sai", "3", "n/a", "1", "9", "9", "1"],
      ["Bịa dòng, file hoặc CVE", "0", "0", "0", "0", "0", "0"],
    ]),
    takeaway: T("Every mismatch was NEED MORE INFO caused by missing code. One run each: Not a model ranking.", "Mọi chỗ lệch là NEED MORE INFO do thiếu code. Mỗi cách chạy một lần: Không phải xếp hạng model."),
    notes: T("Same Prompt A, same 13-finding input, scored against the reviewed reference labels. Skill = Trail of Bits vulnerability-triage-brocards 0.1.3 (it does not output OWASP/CWE codes, hence n/a). Source: User_Guide §4.4 step 2; scripts/ai_triage/comparison_6_runs.md.",
      "Cùng Prompt A, cùng input 13 finding, chấm theo nhãn tham chiếu đã duyệt. Skill = Trail of Bits vulnerability-triage-brocards 0.1.3 (không ghi mã OWASP/CWE, nên n/a). Nguồn: User_Guide §4.4 bước 2; scripts/ai_triage/comparison_6_runs.md."),
  },
  {
    layout: "cards", headSize: 20, size: 18, section: AI,
    kicker: T("AI | Failure modes", "AI | Failure modes"),
    title: T("When AI answers can mislead", "Khi nào câu trả lời của AI dễ gây hiểu lầm"),
    cards: [
      { tone: "orange", icon: "FaBullhorn", head: T("Surer than the evidence", "Nói chắc hơn bằng chứng"), lines: T(
        ["Called a local HTTP call \"safe\" with no doubt", "4 of the 6 runs did this", "**Guard:** Score against human labels"],
        ["Gọi một lệnh HTTP cục bộ là \"an toàn\" tuyệt đối", "4 trong 6 lần chạy như vậy", "**Cách phòng:** Chấm theo nhãn của người"]) },
      { tone: "brick", icon: "FaTags", head: T("Wrong OWASP or CWE codes", "Ghi sai mã OWASP hoặc CWE"), lines: T(
        ["Every run that gave codes had a wrong pair", "On ZAP alerts: 2 of 4 pairs wrong", "**Guard:** Look up each code yourself"],
        ["Lần chạy nào ghi mã cũng có cặp sai", "Với alert ZAP: 2 trong 4 cặp sai", "**Cách phòng:** Tự tra lại từng mã"]) },
      { tone: "slate", icon: "FaPuzzlePiece", head: T("Only as good as its input", "Chỉ tốt bằng input"), lines: T(
        ["Missed a race: Those lines were not in the input", "Missed the checkout bug: No checkout handler given", "**Guard:** Give whole functions"],
        ["Bỏ sót race: Input thiếu các dòng đó", "Bỏ sót lỗi checkout: Không có handler checkout", "**Cách phòng:** Đưa nguyên hàm"]) },
    ],
    notes: T("Left and middle: User_Guide §5 row 8 (on the localhost HTTP finding, 4 of 6 runs said it is safe in absolute terms; it is 'real but insignificant' in this local test script, test_profile.js:6, other environments not checked. All 5 runs that gave OWASP codes paired at least one CWE with the wrong OWASP 2025 category; on ZAP output 2 of 4 pairs were wrong, demo_n05_promptA_zap_output.md). Right: §5 row 9 (every AI disagreement was NEED MORE INFO caused by missing code; no run saw the race on the login lockout counter, server.js:35, :54, :60, CWE-362, because the input skipped those lines; a human found it by reading the whole function. Prompt D missed #38 without the checkout handler and found it once the handler was added). NEED MORE INFO means 'go and look', never 'safe'.",
      "Trái và giữa: User_Guide §5 dòng 8 (với finding HTTP tới localhost, 4/6 lần chạy nói là an toàn tuyệt đối; thực tế là \"thật nhưng không đáng kể\" trong script test cục bộ này, test_profile.js:6, các môi trường khác chưa kiểm. Cả 5 lần chạy có ghi mã OWASP đều có ít nhất một cặp CWE ghép sai mục OWASP 2025; với output ZAP, 2/4 cặp sai, demo_n05_promptA_zap_output.md). Phải: §5 dòng 9 (mọi chỗ AI lệch đều là NEED MORE INFO do thiếu code; không lần nào thấy race ở bộ đếm khóa đăng nhập, server.js:35, :54, :60, CWE-362, vì input bỏ qua các dòng đó; người tìm ra nhờ đọc cả hàm. Prompt D bỏ sót #38 khi thiếu handler checkout và tìm ra ngay khi được thêm). NEED MORE INFO nghĩa là \"phải đi xem\", không bao giờ là \"an toàn\"."),
  },
];

const AUDIT = T("Vulnerabilities", "Lỗ hổng");
const audit = [
  {
    layout: "section", num: 5, section: AUDIT,
    kicker: T("Part 5", "Phần 5"),
    title: T("Vulnerabilities on EShop", "Lỗ hổng trên EShop"),
    tagline: T("For each one: What it is, how to find it, PoC, fix", "Từng lỗ hổng: Là gì, cách tìm, PoC, cách sửa"),
    notes: T("Each vulnerability follows the 7 steps: definition, EShop example, manual detection, tools, paper, PoC, fix. Papers (step 5) are in the notes of each slide; re-running them is planned after the talk (decision 06/11). Sources: User_Guide §4.5; docs/audit/.",
      "Mỗi lỗ hổng đi qua 7 bước: Định nghĩa, ví dụ trên EShop, phát hiện thủ công, tool, paper, PoC, cách sửa. Paper (bước 5) ghi trong ghi chú từng slide; chạy lại paper làm sau buổi trình bày (quyết định 6/11). Nguồn: User_Guide §4.5; docs/audit/."),
  },
  {
    layout: "table", section: AUDIT, colW: [0.18, 0.44, 0.38], rowH: 0.5, size: 16,
    kicker: T("Vulnerability | Approach", "Lỗ hổng | Cách tiếp cận"),
    title: T("What to look for: Each item has a sign", "Biết tìm gì: Mỗi mục OWASP có một dấu hiệu"),
    head: T(["Item", "Sign in the code", "Find it with"], ["Mục", "Dấu hiệu trong code", "Tìm bằng"]),
    rows: T([
      ["A05 Injection", "User input glued straight into SQL or HTML", "grep, Semgrep rule; send a payload"],
      ["A10 Exceptions", "Errors sent to the client, ignored, or left half done", "Send bad input; grep `err`"],
      ["A01 Access control", "A route that checks no login, role or owner", "List routes; call again with a wrong token (curl, ZAP)"],
      ["A06 Design", "The server trusts a value it should compute itself", "Requirement next to code; AI; tamper requests"],
      ["A09 Logging", "A security event with no log call", "grep log calls; AI log review"],
      ["SSRF", "The server calls a URL taken from the request", "grep outgoing HTTP calls"],
    ], [
      ["A05 Injection", "Input người dùng ghép thẳng vào câu SQL hoặc HTML", "grep, rule Semgrep; gửi payload"],
      ["A10 Ngoại lệ", "Lỗi bị gửi ra client, bị bỏ qua, hoặc làm dở giữa chừng", "Gửi input sai; grep `err`"],
      ["A01 Phân quyền", "Route không kiểm đăng nhập, vai trò hoặc người sở hữu", "Liệt kê route; gọi lại bằng token sai (curl, ZAP)"],
      ["A06 Thiết kế", "Server lấy từ client giá trị lẽ ra phải tự tính", "Đặt yêu cầu cạnh code; AI; sửa request"],
      ["A09 Ghi log", "Sự kiện bảo mật không có lệnh ghi log", "grep lệnh log; AI review log"],
      ["SSRF", "Server gọi một URL lấy từ request", "grep lệnh gọi HTTP ra ngoài"],
    ]),
    takeaway: T("The sign comes from the description of each OWASP item; logic bugs also need the app's requirements.", "Dấu hiệu lấy từ phần mô tả của từng mục OWASP; lỗi logic cần thêm đặc tả của ứng dụng."),
    notes: T("How the group found the bugs at the start: reading the source code (by hand and with AI) against the EShop requirements (README FR-01 to FR-24, SEC-01 to SEC-07), see docs/khao-sat/EShop_Vulnerability_List.md. Each sign is the code-level form of the OWASP Top 10:2025 description of that item (top10.owasp.org/2025). The next slides turn each sign into a search a newcomer can repeat, then confirm the leads with a PoC. To do (W09): compare with the OWASP Web Security Testing Guide and add what is missing.",
      "Lúc đầu nhóm tìm ra các lỗi bằng cách đọc mã nguồn (thủ công và có AI hỗ trợ), đối chiếu với đặc tả EShop (README FR-01 đến FR-24, SEC-01 đến SEC-07), xem docs/khao-sat/EShop_Vulnerability_List.md. Mỗi dấu hiệu là dạng trong code của phần mô tả mục đó trong OWASP Top 10:2025 (top10.owasp.org/2025). Các slide sau biến từng dấu hiệu thành lệnh tìm mà người mới làm lại được, rồi xác nhận manh mối bằng PoC. Việc treo (W09): Đối chiếu với OWASP Web Security Testing Guide và bổ sung phần còn thiếu."),
  },
  {
    layout: "terminal", section: AUDIT,
    kicker: T("Vulnerability | A05 Injection", "Lỗ hổng | A05 Injection"),
    title: T("A05: Find input glued into SQL or HTML", "A05: Tìm chỗ ghép input vào SQL và HTML"),
    sign: T("Sign: User input glued straight into SQL or HTML", "Dấu hiệu: Input người dùng ghép thẳng vào câu SQL hoặc HTML"),
    blocks: [
      { label: T("1. Find SQL built from a string with ${...}", "1. Tìm câu SQL ghép chuỗi bằng ${...}"), size: 18, lines: [
        "$ cd eshop-sut",
        "$ grep -nE '`(SELECT|INSERT|UPDATE|DELETE)[^`]*\\$\\{' backend/*.js",
        "backend/server.js:144:    const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;",
      ], mark: [["${searchQuery}", 2]] },
      { label: T("2. Find places that print raw HTML, and what they print", "2. Tìm chỗ in HTML thô, và giá trị được in ra"), size: 18, lines: [
        "$ grep -rn \"dangerouslySetInnerHTML\" frontend-web/src frontend-admin/src | tr -s ' '",
        "frontend-web/src/App.jsx:27: <span dangerouslySetInnerHTML={{ __html: `Chào, ${user.name}` }} />",
        "frontend-web/src/pages/Home.jsx:64: <span dangerouslySetInnerHTML={{ __html: search }} />",
        "frontend-web/src/pages/Home.jsx:71: dangerouslySetInnerHTML={{ __html: errorHtml }}",
        "frontend-admin/src/App.jsx:801: dangerouslySetInnerHTML={{",
      ], mark: [["${user.name}", 1], ["search }}", 2], ["errorHtml", 3]] },
    ],
    takeaway: T("Each place prints a value from the user: Only real input proves it is exploitable.", "Mỗi chỗ in ra một giá trị từ người dùng: Phải gửi dữ liệu thật vào mới chứng minh được lỗi."),
    notes: T("Definition: untrusted input is interpreted as code. Breaks confidentiality and integrity. Real CVEs: CVE-2023-34362 MOVEit Transfer (SQLi, CWE-89); CVE-2024-4439 WordPress Core (stored XSS, CWE-79; NVD: CWE-80). EShop: #23 server.js:144 `... LIKE '%${searchQuery}%'`; #24–#26 dangerouslySetInnerHTML in App.jsx:27, Home.jsx:64, 71, admin App.jsx:801. Manual (run inside eshop-sut/, re-run 13/11/2026; tr -s ' ' only squeezes the indentation): the first grep finds only server.js:144 (every other query uses ?); the second finds the 4 sinks and shows the value each one prints (user.name, the search text, the SQL error; admin App.jsx:801 prints o.shipping_address on the next line). grep cannot tell a safe constant from user data, so each lead is a hypothesis until the PoC on the next slide. Our Semgrep rule eshop-xss-dangerously-set-innerhtml automates this search and excludes constants (Semgrep chapter). Commands from admin/weekly/W04/23120017/semgrep_triage.md §4. p/owasp-top-ten: 0. AI labels it REAL and proposes a parameterised query but has to be reminded of the error leak and all 4 sinks. Paper: Splendor, ISSTA 2023. Source: User_Guide §4.5.1, §7.2.",
      "Định nghĩa: Input không tin cậy bị hiểu như code. Vi phạm confidentiality và integrity. CVE thật: CVE-2023-34362 MOVEit Transfer (SQLi, CWE-89); CVE-2024-4439 WordPress Core (stored XSS, CWE-79; NVD: CWE-80). EShop: #23 server.js:144 `... LIKE '%${searchQuery}%'`; #24–#26 dangerouslySetInnerHTML ở App.jsx:27, Home.jsx:64, 71, admin App.jsx:801. Thủ công (chạy trong eshop-sut/, chạy lại 13/11/2026; tr -s ' ' chỉ rút gọn khoảng trắng đầu dòng): Lệnh grep đầu chỉ ra server.js:144 (mọi truy vấn khác dùng ?); lệnh thứ hai ra 4 sink và cho thấy giá trị được in ra (user.name, chữ tìm kiếm, thông báo lỗi SQL; admin App.jsx:801 in o.shipping_address ở dòng kế tiếp). grep không phân biệt hằng an toàn với dữ liệu người dùng, nên mỗi manh mối chỉ là giả thuyết cho tới PoC ở slide sau. Rule Semgrep eshop-xss-dangerously-set-innerhtml tự động hóa việc tìm này và loại hằng (chương Semgrep). Lệnh lấy từ admin/weekly/W04/23120017/semgrep_triage.md §4. p/owasp-top-ten: 0. AI gán REAL và đề xuất truy vấn tham số hóa nhưng phải được nhắc thêm lỗi lộ thông báo và đủ 4 sink. Paper: Splendor, ISSTA 2023. Nguồn: User_Guide §4.5.1, §7.2."),
  },
  {
    layout: "images", section: AUDIT,
    kicker: T("Vulnerability | A05 PoC", "Lỗ hổng | A05 PoC"),
    title: T("PoC: Real input confirms the leads", "PoC: Gửi dữ liệu thật để xác nhận manh mối"),
    images: [
      { label: T("SQL injection: Emails, passwords and roles come out of the users table", "SQL injection: Lấy được email, mật khẩu, vai trò từ bảng users"), size: 18, lines: [
        "$ python scripts/poc_injection.py",
        "[SQLi-3] #23  UNION injection -> exfiltrate email|password|role from users table",
        "    response: [{\"id\":1,\"name\":\"admin@eshop.com|Admin123!|admin\",\"price\":0, ...",
        "    CHECKPOINT: PASS — exfiltrated 6 credential rows; admin password present = True",
      ], mark: ["admin@eshop.com|Admin123!|admin"] },
      { file: "xss_stored_banner.png", px: [1280, 135], w: 12.1, cap: "above",
        caption: T("XSS: A name with a script runs in the browser and reads the login token (self-XSS)", "XSS: Tên chứa mã script chạy trong trình duyệt và đọc được token đăng nhập (self-XSS)") },
    ],
    takeaway: T("After the fix (bound parameter), the same payloads return 0 rows.", "Sau khi sửa (bind tham số), cùng các payload trả về 0 dòng."),
    notes: T("SQL injection: excerpt of the saved output admin/weekly/W05/23120017/poc_output.txt (23/10/2026; lines skipped); the run ends with 'Total: 5/5 checkpoints passed'. The row count grows with every run (the XSS case registers a user); on a freshly seeded database it is 2. XSS: crop of the real screenshot admin/weekly/W05/23120017/03_xss_stored_alert.png: a user registered with a name containing <img src=x onerror=...>; when the shop shows the name, the script runs and draws this banner with the session token from localStorage (03_xss_evidence.txt). Python 3, standard library only, backend at http://localhost:3000. The script is data-driven: all SQLi/XSS cases come from a CASES table, each with a checkpoint. SQLi-1 (' OR '1'='1) returns all 5 products. SQLi-2 (') → HTTP 500 with the raw SQLITE_ERROR (A10 #59). XSS-1: a name <img src=x onerror=...> is stored and returned unescaped. The PoC proves self-XSS only: the script runs in the session of the user who registered the name. Fix: LIKE '%' || ? || '%' with a bound value + a generic error message. AI fixes go the right way but often forget the error leak or write LIKE '%?%', which never binds. Source: User_Guide §4.5.1 step 6; scripts/poc_fix_comparison.md §2, §3.1.",
      "SQL injection: Trích output đã lưu admin/weekly/W05/23120017/poc_output.txt (23/10/2026; có lược dòng); lần chạy kết thúc bằng 'Total: 5/5 checkpoints passed'. Số dòng tăng sau mỗi lần chạy (ca XSS đăng ký thêm user); trên database vừa tạo lại thì là 2. XSS: Cắt từ ảnh chụp thật admin/weekly/W05/23120017/03_xss_stored_alert.png: Một user đăng ký với tên chứa <img src=x onerror=...>; khi shop hiển thị tên, script chạy và vẽ banner này kèm token đăng nhập lấy từ localStorage (03_xss_evidence.txt). Python 3, chỉ thư viện chuẩn, backend ở http://localhost:3000. Script kiểu data-driven: Mọi ca SQLi/XSS lấy từ bảng CASES, mỗi ca một checkpoint. SQLi-1 (' OR '1'='1) trả về cả 5 sản phẩm. SQLi-2 (') → HTTP 500 kèm SQLITE_ERROR thô (A10 #59). XSS-1: Tên <img src=x onerror=...> được lưu và trả về nguyên văn. PoC chỉ chứng minh self-XSS: Script chạy trong phiên của chính người đăng ký tên đó. Cách sửa: LIKE '%' || ? || '%' với giá trị bind + thông báo lỗi chung. Fix của AI đúng hướng nhưng hay quên lỗi lộ thông báo hoặc viết LIKE '%?%', kiểu này không bao giờ bind. Nguồn: User_Guide §4.5.1 bước 6; scripts/poc_fix_comparison.md §2, §3.1."),
  },
  {
    layout: "terminal", section: AUDIT,
    kicker: T("Vulnerability | A10 Exceptional conditions", "Lỗ hổng | A10 Exceptional conditions"),
    title: T("A10: Find errors that leak or get ignored", "A10: Tìm chỗ lỗi bị lộ ra hoặc bị bỏ qua"),
    sign: T("Sign: Errors sent to the client, ignored, or left half done", "Dấu hiệu: Lỗi bị gửi ra client, bị bỏ qua, hoặc làm dở giữa chừng"),
    blocks: [
      { label: T("1. Send one quote to the search box, read the response", "1. Gửi một dấu nháy vào ô tìm kiếm, đọc response"), size: 18, lines: [
        "    GET /api/products?search=\"'\"",
        "    response: <h1>Database Error</h1><p>SQLITE_ERROR: unrecognized token: \"'\"</p>",
      ], mark: ["SQLITE_ERROR: unrecognized token"] },
      { label: T("2. Find callbacks that receive err but never use it", "2. Tìm callback nhận err mà không dùng err"), size: 18, lines: [
        "$ grep -nE -A1 \"\\(err, ?[A-Za-z_]+\\) => \\{\" eshop-sut/backend/server.js \\",
        "  | awk '/^[0-9]+:/{cb=$0; next} /^[0-9]+-/{ if ($0 !~ /(^|[^A-Za-z_])err([^A-Za-z_]|$)/) print cb }' \\",
        "  | wc -l",
        "14",
      ], mark: [["14", 3]] },
      { label: T("3. Look for a transaction around the CSV import", "3. Tìm transaction quanh phần import CSV"), size: 18, lines: [
        "$ grep -nE \"BEGIN|ROLLBACK|COMMIT\" eshop-sut/backend/server.js",
        "$",
      ] },
    ],
    notes: T("Step 1 is the PoC case SQLi-2 (admin/weekly/W05/23120017/poc_output.txt): the search text is a single quote '. Steps 2 and 3 re-run 13/11/2026 from the repo root; step 3 prints nothing, so the import has no transaction. The awk part matches the whole word err: a first version with /err/ found only 10 of 14 because it also matched 'error:' (User_Guide §5 row 2). Fix: log the error on the server, send a generic message, wrap the import in a transaction, handle err before using the result. Definition: the app reacts to errors in a way that leaks information or leaves data half-changed. Breaks confidentiality and integrity; CWE-209, CWE-460, CWE-754. #59: the SQL error is sent to the client (server.js:149) and then shown as HTML (Home.jsx:71); rule eshop-sql-error-leak. #60: CSV import without BEGIN / ROLLBACK. #61: 14 places in server.js. p/owasp-top-ten reports no A10 bug. AI labels the leak REAL and the ignored err places NEED MORE INFO (no reproducer yet). Not every oddity is a vulnerability: #62 (200 {} for a missing product) is an API bug. Paper: exception-handling bugs in C++, ICSE 2023 (no code; ESSS, USENIX Security 2024, proposed instead, not decided). Source: User_Guide §4.5.3.",
      "Bước 1 là ca SQLi-2 của PoC (admin/weekly/W05/23120017/poc_output.txt): Chữ tìm kiếm là một dấu nháy '. Bước 2 và 3 chạy lại 13/11/2026 ở thư mục gốc repo; bước 3 không in ra gì, nghĩa là import không có transaction. Phần awk khớp đúng từ err: bản đầu dùng /err/ chỉ ra 10/14 vì khớp nhầm chữ 'error:' (User_Guide §5 dòng 2). Cách sửa: Log lỗi ở server, trả thông báo chung, bọc import trong transaction, xử lý err trước khi dùng kết quả. Định nghĩa: App phản ứng với lỗi theo cách làm lộ thông tin hoặc để dữ liệu thay đổi dở dang. Vi phạm confidentiality và integrity; CWE-209, CWE-460, CWE-754. #59: Lỗi SQL gửi cho client (server.js:149) rồi hiển thị như HTML (Home.jsx:71); rule eshop-sql-error-leak. #60: Import CSV không có BEGIN / ROLLBACK. #61: 14 chỗ trong server.js. p/owasp-top-ten không báo lỗi A10 nào. AI gán lỗi lộ thông báo là REAL và các chỗ bỏ qua err là NEED MORE INFO (chưa có reproducer). Không phải bất thường nào cũng là lỗ hổng: #62 (200 {} khi sản phẩm không tồn tại) là lỗi API. Paper: Lỗi xử lý exception trong C++, ICSE 2023 (không có code; ESSS, USENIX Security 2024, được đề xuất thay, chưa chốt). Nguồn: User_Guide §4.5.3."),
  },
  {
    layout: "terminal", section: AUDIT,
    kicker: T("Vulnerability | A01 Broken Access Control", "Lỗ hổng | A01 Broken Access Control"),
    title: T("A01: Ask of every route: Who may call it?", "A01: Hỏi từng route: Ai được gọi route này?"),
    sign: T("Sign: A route that checks no login, role or owner", "Dấu hiệu: Route không kiểm đăng nhập, vai trò hoặc người sở hữu"),
    blocks: [
      { label: T("1. List every route and its middleware", "1. Liệt kê mọi route và middleware của nó"), size: 16, lines: [
        "$ grep -nE '^app\\.(get|post|put|delete)' eshop-sut/backend/server.js",
        "167:app.post(\"/api/products\", (req, res) => {",
        "...",
        "344:app.get(\"/api/orders/:id\", (req, res) => {",
        "...",
        "494:app.get(\"/api/admin/users\", authenticateToken, (req, res) => {",
      ], mark: [["(req, res)", 1], ["(req, res)", 3], ["authenticateToken", 5]] },
      { label: T("2. Call it again as the wrong person, then automate with ZAP", "2. Gọi lại bằng danh tính sai, rồi tự động hóa bằng ZAP"), size: 16, lines: [
        "$ curl -H \"Authorization: Bearer $USER_TOKEN\" localhost:3000/api/admin/users",
        "$ scripts/zap/run_a01.sh eshop-sut /tmp/zap_run",
      ] },
    ],
    notes: T("Definition: the server lets a caller use another role's function (BFLA), touch someone else's object (BOLA) or set a field they may not set (BOPLA). Breaks authorization, plus confidentiality and integrity. Real CVE: CVE-2025-29927 Next.js, a crafted header skips the authorization middleware (CWE-285), same root cause as #1. EShop (server.js): #1 admin routes check the token, never the role (admin and category routes :199, :249–269, :457–525; the token check itself is the middleware at :100–110); #2 :167, 179, 191; #3 :344–349; #4 :118–129; #5 :52, 112–115. Step 1 output re-run 13/11/2026 (31 routes, 3 shown). Lines 167 and 344 have no authenticateToken; admin route 494 has authenticateToken but no role check. Step 2: log in as test@eshop.com, copy the token, call admin, order and profile routes with it, with no token, with another user's id, and with an extra role field. Manual: grep -nE '^app\\.(get|post|put|delete)' eshop-sut/backend/server.js, then replay each request as the wrong identity (curl -H \"Authorization: Bearer $USER_TOKEN\" localhost:3000/api/admin/users → 200). Fix: scripts/zap/fix_a01.patch (requireAdmin on 10 admin/category routes and 3 product routes; WHERE id = ? AND user_id = ?; reject any body with role; list columns instead of SELECT *). Still open: requireAdmin trusts the role in the JWT, safe only once the hardcoded key is gone; passwords are stored in clear text (A04, other group). Papers: BACScan CCS 2025; BolaRay CCS 2024; mass assignment in REST APIs ICSE 2023. Source: User_Guide §4.5.2.",
      "Định nghĩa: Server để người gọi dùng chức năng của vai trò khác (BFLA), đụng vào đối tượng của người khác (BOLA) hoặc đặt một trường không được phép (BOPLA). Vi phạm authorization, kèm confidentiality và integrity. CVE thật: CVE-2025-29927 Next.js, một header chế sẵn bỏ qua middleware kiểm quyền (CWE-285), cùng gốc lỗi với #1. EShop (server.js): #1 route admin kiểm token, không kiểm role (các route admin và danh mục :199, :249–269, :457–525; phần kiểm token là middleware ở :100–110); #2 :167, 179, 191; #3 :344–349; #4 :118–129; #5 :52, 112–115. Output bước 1 chạy lại 13/11/2026 (31 route, hiện 3). Dòng 167 và 344 không có authenticateToken; route admin 494 có authenticateToken nhưng không kiểm vai trò. Bước 2: Đăng nhập test@eshop.com, chép token, gọi các route admin, đơn hàng, hồ sơ bằng token đó, không token, id của người khác, và thêm trường role. Thủ công: grep -nE '^app\\.(get|post|put|delete)' eshop-sut/backend/server.js, rồi gửi lại từng request với danh tính sai (curl -H \"Authorization: Bearer $USER_TOKEN\" localhost:3000/api/admin/users → 200). Cách sửa: scripts/zap/fix_a01.patch (requireAdmin trên 10 route admin, danh mục và 3 route ghi sản phẩm; WHERE id = ? AND user_id = ?; từ chối body có role; liệt kê cột thay cho SELECT *). Còn mở: requireAdmin tin role trong JWT, chỉ an toàn khi bỏ khóa JWT viết cứng; mật khẩu vẫn lưu dạng rõ (A04, nhóm kia). Paper: BACScan CCS 2025; BolaRay CCS 2024; mass assignment trong REST API ICSE 2023. Nguồn: User_Guide §4.5.2."),
  },
  {
    layout: "images", section: AUDIT,
    kicker: T("Vulnerability | A01 PoC", "Lỗ hổng | A01 PoC"),
    title: T("PoC: Before the fix, ZAP shows all 5 bugs", "PoC: Trước khi sửa, ZAP chỉ ra cả 5 lỗi"),
    images: [
      { file: "zap_a01_checkpoints.png", px: [1090, 242], w: 9.4, marks: [[795, 20, 292, 20], [0, 220, 125, 22]],
        caption: T("Checkpoints: The server allows what it must refuse", "Checkpoint: Server cho phép điều lẽ ra phải từ chối") },
      { file: "zap_a01_password_alert.png", px: [1020, 123], w: 9.4, marks: [[5, 30, 805, 22]],
        caption: T("Our rule: A response contains a password", "Rule tự viết: Response có trường password") },
    ],
    notes: T("report/img/a01/01_zap_a01_checkpoints.png (16/10/2026): 6 mismatches cover bugs #1 to #4 (role = admin shows the role change worked). report/img/a01/02_zap_a01_report.png: our passive rule scripts/zap/password_in_response.js reports bug #5 as the High alert \"Password field exposed in API response (EShop custom rule)\". The data-driven job also let the test user read all 4 of the admin's orders (10 CSV rows, 4 checkpoint mismatches; the test user's own orders 2 and 5 correctly return 200). Source: User_Guide §4.3, §4.5.2 step 6.",
      "report/img/a01/01_zap_a01_checkpoints.png (16/10/2026): 6 chỗ lệch ứng với lỗi #1 đến #4 (role = admin cho thấy đổi vai trò thành công). report/img/a01/02_zap_a01_report.png: Rule passive tự viết scripts/zap/password_in_response.js báo lỗi #5 thành alert High \"Password field exposed in API response (EShop custom rule)\". Job data-driven còn cho user test đọc được cả 4 đơn của admin (CSV 10 dòng, 4 checkpoint mismatches; 2 đơn của chính user test, số 2 và 5, trả 200 là đúng). Nguồn: User_Guide §4.3, §4.5.2 bước 6."),
  },
  {
    layout: "terminal", section: AUDIT,
    kicker: T("Vulnerability | A01 Fix", "Lỗ hổng | A01 Cách sửa"),
    title: T("After the fix: Same command, no mismatch", "Sau khi sửa: Cùng lệnh, không còn chỗ lệch"),
    blocks: [
      { label: T("The fix (excerpt of scripts/zap/fix_a01.patch)", "Bản sửa (trích scripts/zap/fix_a01.patch)"), size: 18, lines: [
        "+const requireAdmin = (req, res, next) => {",
        "+  if (req.user.role !== \"admin\") return res.status(403).json({ error: \"Admin only\" });",
        "+  next();",
        "+};",
        "...",
        "+  if (\"role\" in req.body) return res.status(400).json({ error: \"role cannot be changed\" });",
      ], mark: ["req.user.role !== \"admin\"", "\"role\" in req.body"] },
      { label: T("Run again: scripts/zap/run_a01.sh eshop-sut /tmp/zap_run", "Chạy lại: scripts/zap/run_a01.sh eshop-sut /tmp/zap_run"), size: 18, lines: [
        "Automation plan succeeded!",
        "--- data-driven BOLA: 10 rows, 0 checkpoint mismatches",
        "role = user",
      ], mark: ["0 checkpoint mismatches", "role = user"] },
    ],
    notes: T("Patch excerpt: lines 17–21 and 35 of scripts/zap/fix_a01.patch. The full patch (51 changed lines in server.js) also adds requireAdmin to the 10 admin and category routes and the 3 product write routes, queries orders with WHERE id = ? AND user_id = ? (another user's order returns 404), and lists columns instead of SELECT * so no password leaves the server. Run output: last lines of scripts/zap/out/after/zap_a01_run.txt. The fix was drafted with AI and accepted only when this run passed every checkpoint. Still open: requireAdmin trusts the role in the JWT, safe only once the hardcoded key is gone; passwords are stored in clear text (A04, other group). Source: User_Guide §4.5.2 step 6.",
      "Trích bản sửa: dòng 17–21 và 35 của scripts/zap/fix_a01.patch. Bản đầy đủ (51 dòng thay đổi trong server.js) còn thêm requireAdmin cho 10 route admin, danh mục và 3 route ghi sản phẩm, truy vấn đơn bằng WHERE id = ? AND user_id = ? (đơn của người khác trả 404), và liệt kê cột thay cho SELECT * để mật khẩu không ra khỏi server. Output: Các dòng cuối của scripts/zap/out/after/zap_a01_run.txt. Bản sửa soạn cùng AI, chỉ được chấp nhận khi lần chạy này qua mọi checkpoint. Còn mở: requireAdmin tin role trong JWT, chỉ an toàn khi bỏ khóa JWT viết cứng; mật khẩu vẫn lưu dạng rõ (A04, nhóm kia). Nguồn: User_Guide §4.5.2 bước 6."),
  },
  {
    layout: "steps", section: AUDIT,
    kicker: T("Vulnerability | A06 Insecure Design", "Lỗ hổng | A06 Insecure Design"),
    title: T("A06: Put the requirement next to the code", "A06: Đặt yêu cầu cạnh code mà đọc"),
    sign: T("Sign: The server trusts a value it should compute itself", "Dấu hiệu: Server lấy từ client giá trị lẽ ra phải tự tính"),
    takeaway: T("Scanners know no requirements, so design bugs are found by reading and tampering.", "Tool quét không biết yêu cầu, nên lỗi thiết kế phải tìm bằng cách đọc và sửa request."),
    steps: [
      { icon: "FaListCheck", head: T("Match", "Đối chiếu"), cmd: "FR-08 → server.js:297\nFR-09 → server.js:362", text: T("For each rule, find the server line that enforces it", "Mỗi quy tắc: Tìm dòng code ở server ép buộc nó") },
      { icon: "FaMagnifyingGlass", head: T("Search", "Tìm"), cmd: "grep -n \"req.body\"\n eshop-sut/backend/\n server.js", text: T("Find values the server should compute itself", "Tìm giá trị lẽ ra server phải tự tính") },
      { icon: "FaPenToSquare", head: T("Tamper", "Sửa request"), cmd: "{\"total_amount\": 1}\n{\"total_amount\": 300000}", text: T("Own values, edge values, skipped steps", "Giá trị tự đặt, giá trị biên, bỏ qua một bước") },
    ],
    notes: T("This is how #38–#44 were found. Fields to look for: total_amount, user_id, status. Tampering: change total_amount, send exactly min_order_amount, drop user_id, skip a step (never call /api/coupon-usage), change the status at the wrong time (cancel an order in 'shipping'). Tools: curl or the ZAP Request Editor. Tools found 0 of these: Semgrep (13 rulesets) and the ZAP baseline. AI with Prompt D found all 7, one requirement per run. Source: docs/audit/A06_A09_SSRF_vi.md §1.3, §1.4. Definition: users break a business rule because the server takes from the client a value it should compute, or does not enforce a rule (who, when, how many times). Breaks integrity and authorization. Real CVE: CVE-2025-6025, a WooCommerce tip plugin: no server-side check, so a negative tip becomes a discount down to a free order (CWE-602). EShop: #38 server.js:299, :303 (FR-08); #39–#42 :362–454 (FR-09); #43 :504–507 (FR-19); #44 :329 (FR-10). PoC #38 and #39–#41 confirmed with requests; #42–#44 not run. Paper: YuraScanner, NDSS 2025 (LLM reaches multi-step flows but tests only XSS, not logic). Source: docs/audit/A06_A09_SSRF_vi.md §1.",
      "Đây là cách đã tìm ra #38–#44. Trường cần tìm: total_amount, user_id, status. Sửa request: Đổi total_amount, gửi đúng min_order_amount, bỏ user_id, bỏ qua một bước (không gọi /api/coupon-usage), đổi trạng thái sai lúc (hủy đơn đang 'shipping'). Công cụ: curl hoặc ZAP Request Editor. Tool tìm ra 0 lỗi: Semgrep (13 ruleset) và ZAP baseline. AI với Prompt D tìm ra đủ 7, mỗi yêu cầu một lượt. Nguồn: docs/audit/A06_A09_SSRF_vi.md §1.3, §1.4. Định nghĩa: Người dùng phá được quy tắc nghiệp vụ, vì server lấy từ client một giá trị lẽ ra phải tự tính, hoặc không ép buộc một quy tắc (ai, khi nào, bao nhiêu lần). Vi phạm integrity và authorization. CVE thật: CVE-2025-6025, plugin tip của WooCommerce: Không kiểm ở server, nên tip âm biến thành giảm giá, tới mức đơn miễn phí (CWE-602). EShop: #38 server.js:299, :303 (FR-08); #39–#42 :362–454 (FR-09); #43 :504–507 (FR-19); #44 :329 (FR-10). PoC #38 và #39–#41 đã xác nhận bằng request; #42–#44 chưa chạy. Paper: YuraScanner, NDSS 2025 (LLM đi tới các luồng nhiều bước nhưng chỉ test XSS, không test logic). Nguồn: docs/audit/A06_A09_SSRF_vi.md §1."),
  },
  {
    layout: "images", section: AUDIT,
    kicker: T("Vulnerability | A06 PoC", "Lỗ hổng | A06 PoC"),
    title: T("PoC: An order that costs 1 dong", "PoC: Đơn hàng chỉ có giá 1 đồng"),
    images: [
      { file: "a06_checkout_request.png", px: [1020, 26], w: 9.0, marks: [[786, 0, 208, 26]],
        caption: T("1. Checkout with a total we chose: 1", "1. Checkout với tổng tiền tự đặt là 1") },
      { file: "a06_checkout_response.png", px: [385, 80], w: 5.0, marks: [[0, 52, 222, 26]],
        caption: T("2. The server accepts it", "2. Server chấp nhận") },
      { file: "a06_order_stored.png", px: [465, 78], w: 5.8, marks: [[40, 0, 140, 78]],
        caption: T("3. The order is stored with total 1", "3. Đơn hàng được lưu với tổng tiền 1") },
    ],
    takeaway: T("Fix: The client sends only products and quantities; the server computes the total from the database.", "Cách sửa: Client chỉ gửi sản phẩm và số lượng; server tự tính tổng tiền từ giá trong database."),
    notes: T("Crops of real screenshots admin/weekly/W05/23120061/03_ and 04_ (PoC #38, 23/10/2026, logged in as the public demo account test@eshop.com). Semgrep (13 rulesets) and the ZAP baseline reported nothing about this bug. Request: POST /api/checkout {\"total_amount\": 1, \"shipping_address\": \"test\"} → \"Checkout successful\"; GET /api/orders/my-orders → total_amount 1. Semgrep: 0 findings in the checkout code; ZAP baseline: 0 related alerts (it never sent a checkout request). Source: docs/audit/A06_A09_SSRF_vi.md §1.4, §1.6.",
      "Cắt từ ảnh chụp thật admin/weekly/W05/23120061/03_ và 04_ (PoC #38, 23/10/2026, đăng nhập bằng tài khoản demo công khai test@eshop.com). Semgrep (13 rulesets) and the ZAP baseline reported nothing about this bug. Request: POST /api/checkout {\"total_amount\": 1, \"shipping_address\": \"test\"} → \"Checkout successful\"; GET /api/orders/my-orders → total_amount 1. Semgrep: 0 finding ở code checkout; ZAP baseline: 0 alert liên quan (chưa từng gửi request checkout). Nguồn: docs/audit/A06_A09_SSRF_vi.md §1.4, §1.6."),
  },
  {
    layout: "terminal", section: AUDIT,
    kicker: T("Vulnerability | A09 Logging and alerting", "Lỗ hổng | A09 Logging and alerting"),
    title: T("A09: Find the log calls in the server", "A09: Tìm lệnh ghi log trong server"),
    sign: T("Sign: A security event with no log call", "Dấu hiệu: Sự kiện bảo mật không có lệnh ghi log"),
    blocks: [
      { label: T("Search the server for every log call", "Tìm mọi lệnh ghi log trong server"), size: 20, lines: [
        "$ grep -n \"console\\.\\|logger\" eshop-sut/backend/server.js",
        "571:  console.log(`Server is running on http://localhost:${PORT}`);",
      ], mark: ["571:  console.log(`Server is running"] },
    ],
    stats: [
      { value: "0", tone: "brick", label: T("Log lines for logins, denials, admin actions", "Dòng log cho đăng nhập, từ chối truy cập, thao tác admin") },
      { value: "10", tone: "orange", label: T("Security events the AI listed, none logged", "Sự kiện bảo mật AI liệt kê, cả 10 không được log") },
      { value: "0", tone: "slate", label: T("Warnings from Semgrep and ZAP", "Cảnh báo từ Semgrep và ZAP") },
    ],
    notes: T("Re-run on 13/11/2026 at EShop commit 85af3ba, same result as 23/10 and 06/11. Definition: failed logins, denied access and admin changes leave no trace, so attacks go unnoticed. Breaks non-repudiation. Real CVE: CVE-2022-30305 Fortinet FortiSandbox and FortiDeceptor, repeated wrong passwords with no log line (CWE-778 per Fortinet, CWE-307 per NVD). Tools: Semgrep reports code that exists, ZAP only sees HTTP, so neither can say 'a log call is missing'. AI log review (promptE_a09_logging_claude_output.md): 10 events, all not logged in the given code, and it says outside logs cannot be ruled out. While running the A06 PoC the console showed only the 3 startup lines. Limit: logs outside the app (proxy, hosting) not checked. Paper: SCLogger, FSE 2024. Source: docs/audit/A06_A09_SSRF_vi.md §2.",
      "Chạy lại ngày 13/11/2026 trên EShop commit 85af3ba, cùng kết quả với 23/10 và 6/11. Định nghĩa: Đăng nhập sai, bị từ chối truy cập, admin thay đổi dữ liệu mà không để lại dấu vết, nên tấn công không ai biết. Vi phạm non-repudiation. CVE thật: CVE-2022-30305 Fortinet FortiSandbox và FortiDeceptor, thử mật khẩu sai liên tục mà không có dòng log nào (CWE-778 theo Fortinet, CWE-307 theo NVD). Tool: Semgrep báo code đang có, ZAP chỉ thấy HTTP, nên không tool nào nói được \"chỗ này thiếu log\". AI review log (promptE_a09_logging_claude_output.md): 10 sự kiện, cả 10 không được log trong code được đưa, và AI ghi rõ không loại trừ được log bên ngoài. Trong lúc chạy PoC A06, console chỉ có 3 dòng khởi động. Giới hạn: Log bên ngoài app (proxy, hosting) chưa kiểm. Paper: SCLogger, FSE 2024. Nguồn: docs/audit/A06_A09_SSRF_vi.md §2."),
  },
  {
    layout: "terminal", section: AUDIT,
    kicker: T("Vulnerability | SSRF", "Lỗ hổng | SSRF"),
    title: T("SSRF: Find every place the server calls a URL", "SSRF: Tìm mọi chỗ server tự gọi một URL"),
    sign: T("Sign: The server calls a URL taken from the request", "Dấu hiệu: Server gọi một URL lấy từ request"),
    blocks: [
      { label: T("Search the backend for every outgoing HTTP call", "Tìm mọi lệnh gọi HTTP ra ngoài trong backend"), size: 18, lines: [
        "$ grep -rnE \"http\\.request|https\\.request|axios|fetch\\(|\\bgot\\b|request\\(\" \\",
        "    eshop-sut/backend --include=*.js --exclude-dir=node_modules",
        "eshop-sut/backend/test_profile.js:1:const axios = require('axios');",
        "eshop-sut/backend/test_profile.js:6:axios.get('http://localhost:3000/api/users/me', ...",
      ], mark: ["test_profile.js", ["http://localhost:3000/api/users/me", 3]] },
    ],
    takeaway: T("Only a hand-run test script, with a fixed URL. Here \"no finding\" means \"no sink\", and grep proves it.", "Chỉ có một script test chạy tay, gọi URL cố định. Ở đây \"không có finding\" là \"không có sink\", và grep chứng minh điều đó."),
    notes: T("Re-run on 13/11/2026 at EShop commit 85af3ba (line 6 cut after the URL). Definition: the server fetches a URL the user controls, so an attacker reaches internal services. CWE-918, part of A01 in OWASP Top 10 2025. Breaks confidentiality. Real CVE: CVE-2025-57822 Next.js, forwarding user-supplied headers through next() can lead to SSRF. Failure mode: 'no finding' can mean 'no sink' or 'the tool did not see the sink'. Papers: SSRF vs. Developers, USENIX Security 2024; Artemis, OOPSLA 2025. Source: docs/audit/A06_A09_SSRF_vi.md §3.",
      "Chạy lại ngày 13/11/2026 trên EShop commit 85af3ba (dòng 6 cắt sau URL). Định nghĩa: Server tải một URL do người dùng điều khiển, nên kẻ tấn công với tới dịch vụ nội bộ. CWE-918, thuộc A01 trong OWASP Top 10 2025. Vi phạm confidentiality. CVE thật: CVE-2025-57822 Next.js, chuyển tiếp header do người dùng gửi qua next() có thể dẫn tới SSRF. Failure mode: \"Không có finding\" có thể là \"không có sink\" hoặc \"tool không thấy sink\". Paper: SSRF vs. Developers, USENIX Security 2024; Artemis, OOPSLA 2025. Nguồn: docs/audit/A06_A09_SSRF_vi.md §3."),
  },
];

const WRAP = T("Wrap-up", "Tổng kết");
const closing = [
  {
    layout: "table", section: WRAP, colW: [0.36, 0.16, 0.16, 0.16, 0.16], rowH: 0.62, size: 20,
    kicker: T("Wrap-up | Choosing a method", "Tổng kết | Chọn cách tìm"),
    title: T("Which way finds which kind of bug", "Loại lỗi nào thì dùng cách nào để tìm"),
    head: T(["Bug", "Grep, reading code", "Semgrep", "ZAP", "AI"], ["Lỗi", "Grep, đọc code", "Semgrep", "ZAP", "AI"]),
    rows: T([
      ["A05 SQL injection, XSS", "✓", "✗ → ✓", "✗", "✓"],
      ["A10 SQL error leak", "✓", "✗ → ✓", "✗", "✓"],
      ["A01 Access control (5 bugs)", "✓", "✗", "✗ → ✓", "✓"],
      ["A06 Design (7 bugs)", "✓", "✗", "✗", "✓"],
      ["A09 No security logging", "✓", "✗", "✗", "✓"],
    ], [
      ["A05 SQL injection, XSS", "✓", "✗ → ✓", "✗", "✓"],
      ["A10 Lộ lỗi SQL", "✓", "✗ → ✓", "✗", "✓"],
      ["A01 Phân quyền (5 lỗi)", "✓", "✗", "✗ → ✓", "✓"],
      ["A06 Thiết kế (7 lỗi)", "✓", "✗", "✗", "✓"],
      ["A09 Không log sự kiện bảo mật", "✓", "✗", "✗", "✓"],
    ]),
    takeaway: T("✗ → ✓: The public ruleset or baseline missed it; our own rule or checkpoint found it.", "✗ → ✓: Ruleset công khai hoặc baseline bỏ sót; rule tự viết hoặc checkpoint tìm ra."),
    notes: T("ZAP ✗ for A05/A10: the baseline is passive and sends no attack. AI ✓ for A06 only when given the requirement and the right handler; for A01, Claude explained why the baseline missed it and drafted the plan, checked by running ZAP. SSRF: no sink, shown by grep only. Every AI ✓ was checked by a person with code or a real request. Source: User_Guide §4.5, §5.",
      "ZAP ✗ ở A05/A10: Baseline là passive, không gửi tấn công. AI ✓ ở A06 chỉ khi được đưa yêu cầu và đúng handler; với A01, Claude giải thích vì sao baseline bỏ sót và soạn plan, đã kiểm bằng cách chạy ZAP. SSRF: Không có sink, chỉ grep chứng minh được. Mọi dấu ✓ của AI đều được người kiểm lại bằng code hoặc request thật. Nguồn: User_Guide §4.5, §5."),
  },
  {
    layout: "table", section: WRAP, colW: [0.19, 0.27, 0.27, 0.27], rowH: 0.95, size: 17, plainFirst: false,
    kicker: T("Wrap-up | Automation", "Tổng kết | Tự động hóa"),
    title: T("Record & Playback, Data-driven, Checkpoints", "Record & Playback, Data-driven, Checkpoints"),
    head: T(["", "Semgrep", "OWASP ZAP", "AI"], ["", "Semgrep", "OWASP ZAP", "AI"]),
    rows: T([
      ["Record & Playback", "Rules in a YAML file and a pinned image: Every run gives the same 20 findings", "A plan replays 7 recorded access-control requests", "The prompt is saved verbatim and sent again to other agents"],
      ["Data-driven", "Labelled test lines, checked with `semgrep --test`: 2/2 and 1/1 passed", "A CSV file: one order and its expected code per row", "One prompt, many inputs: Semgrep findings, then ZAP alerts"],
      ["Checkpoints", "`--error`: Exit code 1 when a rule matches, so CI blocks the merge", "An expected status code for every request", "Each answer is scored against human labels"],
    ], [
      ["Record & Playback", "Rule trong file YAML, image ghim phiên bản: Lần chạy nào cũng ra 20 finding", "Plan phát lại 7 request phân quyền đã ghi", "Lưu nguyên văn prompt, gửi lại y hệt cho agent khác"],
      ["Data-driven", "Các dòng test có nhãn, kiểm bằng `semgrep --test`: 2/2 và 1/1 đạt", "File CSV: Mỗi dòng là một đơn hàng và mã mong đợi", "Một prompt, nhiều input: Finding Semgrep, rồi alert ZAP"],
      ["Checkpoints", "`--error`: Exit code 1 khi có rule khớp, nên CI chặn merge", "Mã trạng thái mong đợi cho từng request", "Chấm từng câu trả lời theo nhãn của người"],
    ]),
    notes: T("Files: Semgrep scripts/semgrep_eshop_rules.yaml run with the image semgrep/semgrep:1.180.0 (20 findings), scripts/tests/eshop_rules.test.js and eshop_xss.test.jsx (ruleid: / ok: labels; run --test one file per command because of a Semgrep crash), output scripts/tests/test_output.txt; the same custom-rule scan with --error exits 1 (re-run 13/11/2026). --error only says whether any rule matched; the expected result per case is checked by semgrep --test. ZAP scripts/zap/a01_access_control.yaml (requestor job), scripts/zap/a01_bola_orders.csv (10 rows: before 4 mismatches, after 0), responseCode per request with positive controls. AI scripts/ai_triage/promptA_sent_verbatim.txt, semgrep_13_findings_input.md, promptA_zap_filled.txt, comparison_6_runs.md. Also data-driven + checkpoints: scripts/poc_injection.py (CASES table, PASS/FAIL per case, non-zero exit on failure). Source: User_Guide §4.1, §4.3, §4.4.",
      "File: Semgrep scripts/semgrep_eshop_rules.yaml chạy bằng image semgrep/semgrep:1.180.0 (20 finding), scripts/tests/eshop_rules.test.js và eshop_xss.test.jsx (nhãn ruleid: / ok:; chạy --test mỗi lệnh một file vì Semgrep bị crash), output scripts/tests/test_output.txt; cùng lệnh quét custom rule thêm --error trả exit 1 (chạy lại 13/11/2026). --error chỉ cho biết có rule khớp hay không; kết quả mong đợi của từng ca do semgrep --test kiểm. ZAP scripts/zap/a01_access_control.yaml (job requestor), scripts/zap/a01_bola_orders.csv (10 dòng: trước 4 chỗ lệch, sau 0), responseCode cho từng request kèm đối chứng dương. AI scripts/ai_triage/promptA_sent_verbatim.txt, semgrep_13_findings_input.md, promptA_zap_filled.txt, comparison_6_runs.md. Thêm data-driven + checkpoint: scripts/poc_injection.py (bảng CASES, PASS/FAIL từng ca, exit khác 0 khi có ca fail). Nguồn: User_Guide §4.1, §4.3, §4.4."),
  },
  {
    layout: "qr", section: WRAP,
    kicker: T("Wrap-up | Activity", "Tổng kết | Activity"),
    title: T("Activity: False-Positive Triage Sprint", "Activity: False-Positive Triage Sprint"),
    qr: T("QR code (to be added)", "Mã QR (bổ sung sau)"),
    items: [
      { head: T("Scan the QR code or open the link", "Quét mã QR hoặc mở link") },
      { head: T("Label each card", "Gán nhãn cho từng thẻ"), text: T("REAL, FALSE POSITIVE or NEED MORE INFO", "REAL, FALSE POSITIVE hoặc NEED MORE INFO") },
      { head: T("Give a one-line reason", "Ghi lý do một dòng"), text: T("Rules and answers are on the page", "Luật chơi và đáp án có sẵn trên trang") },
    ],
    notes: T("TODO activity: link + QR once the activity is done (decision 3/11: web page, or a quiz). Printed backup: activity/Activity_Worksheet.md.",
      "TODO activity: Link + QR sau khi làm xong activity (quyết định 3/11: Trang web, hoặc quiz). Bản in dự phòng: activity/Activity_Worksheet.md."),
  },
  {
    layout: "grid", section: WRAP, cols: 3, iconSize: 0.95, headSize: 26, size: 22,
    kicker: T("Wrap-up | Takeaways", "Tổng kết | Rút ra"),
    title: T("Three things to remember in security testing", "Ba điều cần nhớ khi kiểm thử bảo mật"),
    items: [
      { tone: "teal", head: T("Each tool sees a part", "Mỗi tool thấy một phần"), lines: T(["SAST reads code, DAST calls the app; neither knows the business rules"], ["SAST đọc code, DAST gọi app; không cái nào biết quy tắc nghiệp vụ"]) },
      { tone: "orange", head: T("Triage is the real work", "Triage mới tốn công"), lines: T(["Many findings may be a few bugs; a clean report can hide real ones"], ["Nhiều finding có thể chỉ là vài lỗi; report sạch vẫn có thể giấu lỗi"]) },
      { tone: "brick", head: T("AI is fast, check it", "AI nhanh, nhưng phải kiểm"), lines: T(["Give it the requirement and whole handlers, then replay its requests"], ["Đưa AI yêu cầu và nguyên handler, rồi gửi lại request của nó"]) },
    ],
    notes: T("13 Semgrep findings had only 3 root causes; the ZAP baseline was clean while 5 access-control bugs were exploitable. Source: User_Guide §1.1, §4.4, §5.",
      "13 finding Semgrep chỉ có 3 gốc lỗi; ZAP baseline sạch trong khi 5 lỗi phân quyền khai thác được. Nguồn: User_Guide §1.1, §4.4, §5."),
  },
  {
    layout: "qr", section: WRAP,
    kicker: T("Wrap-up | Videos", "Tổng kết | Video"),
    title: T("Demo videos: Install and run each tool", "Video demo: Cài đặt và chạy từng tool"),
    qr: T("Playlist QR code (to be added)", "Mã QR playlist (bổ sung sau)"),
    items: [
      { icon: "FaDocker", head: T("Install Semgrep and OWASP ZAP", "Cài Semgrep và OWASP ZAP"), text: T("Videos semgrep_02, zap_02", "Video semgrep_02, zap_02") },
      { icon: "FaCode", head: T("Semgrep on EShop", "Semgrep trên EShop"), text: T("First scan, own rules, testing the rules: semgrep_00 to _06", "Quét lần đầu, tự viết rule, kiểm rule: semgrep_00 đến _06") },
      { icon: "FaGlobe", head: T("OWASP ZAP on EShop", "OWASP ZAP trên EShop"), text: T("Baseline, checkpoints before and after the fix: zap_00 to _06", "Baseline, checkpoint trước và sau khi sửa: zap_00 đến _06") },
      { icon: "FaRobot", head: T("AI on EShop", "AI trên EShop"), text: T("Background, Prompt A, Prompt D, real requests: theory_01, ai_00 to _06", "Kiến thức chung, Prompt A, Prompt D, request thật: theory_01, ai_00 đến _06") },
    ],
    notes: T("Video names follow demo/video-script.md (one video per demo, decision 3/11; install videos are semgrep_02_setup and zap_02_setup). TODO: playlist link, QR and timestamps once the videos are uploaded (list in demo/Demo_Videos.md).",
      "Tên video theo demo/video-script.md (mỗi demo một video, quyết định 3/11; video cài đặt là semgrep_02_setup và zap_02_setup). TODO: Link playlist, QR và timestamp khi video được đăng (danh sách trong demo/Demo_Videos.md)."),
  },
  {
    layout: "cards", section: WRAP,
    kicker: T("Wrap-up | References", "Tổng kết | Tham khảo"),
    title: T("References and team", "Tài liệu và nhóm thực hiện"),
    cards: [
      { tone: "teal", icon: "FaBookOpen", head: T("References", "Tài liệu"), lines: T(
        ["OWASP Top 10:2025", "NIST SP 500-297", "NVD for every CVE", "Repo: github.com/angquoc/eshop-security-t09-group05"],
        ["OWASP Top 10:2025", "NIST SP 500-297", "NVD cho mọi CVE", "Repo: github.com/angquoc/eshop-security-t09-group05"]) },
      { tone: "slate", icon: "FaUsers", head: T("Group05", "Group05"), lines: T(
        ["Trần Thanh An: Semgrep, A05, A10", "Hồ Thùy Hương: OWASP ZAP, A01", "Nguyễn Thị Ánh Ngọc: AI, A06, A09, SSRF"],
        ["Trần Thanh An: Semgrep, A05, A10", "Hồ Thùy Hương: OWASP ZAP, A01", "Nguyễn Thị Ánh Ngọc: AI, A06, A09, SSRF"]) },
    ],
    takeaway: T("We used Claude, ChatGPT and Gemini; every AI output was checked by a team member.", "Nhóm có dùng Claude, ChatGPT và Gemini; mọi output của AI đều được thành viên kiểm lại."),
    notes: T("Papers (CORE A or A*): User_Guide §7.1. AI declaration: User_Guide Appendix A and the weekly AI Usage Declaration. Contributions: User_Guide Appendix B. Ngọc also coordinates the group.",
      "Paper (CORE A hoặc A*): User_Guide §7.1. Khai báo AI: User_Guide Phụ lục A và AI Usage Declaration hằng tuần. Đóng góp: User_Guide Phụ lục B. Ngọc kiêm điều phối nhóm."),
  },
];

module.exports = { slides: [...intro, ...background, ...semgrep, ...zap, ...ai, ...audit, ...closing] };
