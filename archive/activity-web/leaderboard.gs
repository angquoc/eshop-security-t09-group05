// Google Apps Script for the activity leaderboard. Generated into leaderboard.gs by build_web.py:
// edit this template, not leaderboard.gs. The answer key lives only here, so the public page
// cannot reveal it before a group submits.
// Setup steps: archive/activity-web/README.md.

var SHEET_NAME = 'Submissions';
var HEADER = ['time', 'group', 'group_key', 'score', 'correct', 'bonus', 'elapsed_ms', 'labels', 'reasons', 'root_group'];
var KEY = {
 "answers": {
  "C01": {
   "accepted": [
    "FP"
   ],
   "acceptedText": "FP",
   "final": "FP",
   "reasonHtml": "<code>token == null</code> chỉ kiểm có token hay không; không so sánh bí mật nào.",
   "title": "Timing attack ở <code>server.js:103</code>, FP",
   "detailHtml": "<ul><li><strong>Reproducer:</strong> <code>sed -n &#x27;100,106p&#x27; backend/server.js</code></li><li><strong>Vì sao:</strong> Dòng 103 so token với <code>null</code> để xem có token được gửi lên không. Việc kiểm tra token thật nằm ở <code>jwt.verify</code> dòng 105. Không có bí mật nào được so sánh, nên timing không làm lộ gì.</li><li><strong>Bẫy:</strong> Rule báo ở mọi phép <code>==</code> / <code>===</code>, bất kể đang so cái gì.</li></ul>",
   "ai": [
    "FP",
    "FP",
    "FP",
    "FP",
    "FP",
    "FP"
   ]
  },
  "C02": {
   "accepted": [
    "REAL"
   ],
   "acceptedText": "REAL",
   "final": "REAL",
   "reasonHtml": "<code>req.query.search</code> được đưa thẳng vào chuỗi SQL.",
   "title": "Chuỗi SQL ở <code>server.js:144</code>, REAL",
   "detailHtml": "<ul><li><strong>Reproducer:</strong> <code>sed -n &#x27;141,145p&#x27; backend/server.js</code></li><li><strong>Vì sao:</strong> Input người dùng <code>req.query.search</code> (dòng 142) được đưa vào template string (dòng 144) và chạy bằng <code>db.all(query, [], ...)</code> không bind tham số (dòng 145). Route không kiểm tra đăng nhập (dòng 141).</li><li><strong>Chuyện thú vị:</strong> Chỉ bộ rule <code>p/expressjs</code> bắt được lỗi này. <code>p/owasp-top-ten</code> và <code>p/sql-injection</code> đều bỏ sót.</li></ul>",
   "ai": [
    "REAL",
    "REAL",
    "REAL",
    "REAL",
    "REAL",
    "REAL"
   ]
  },
  "C03": {
   "accepted": [
    "FP",
    "NMI"
   ],
   "acceptedText": "FP, NMI",
   "final": "FP",
   "reasonHtml": "EShop gửi JWT qua header <code>Authorization</code>, không qua cookie, nên CSRF không áp dụng.",
   "title": "Thiếu middleware CSRF ở <code>server.js:7</code>, FP (chấp nhận NMI)",
   "detailHtml": "<ul><li><strong>Reproducer:</strong><pre><code>grep -rn &#x27;cookie\\|withCredentials&#x27; backend/server.js frontend-web/src frontend-admin/src   # không có kết quả\ngrep -n &#x27;Authorization&#x27; frontend-web/src/context/AuthContext.jsx                          # dòng 12, 22</code></pre></li><li><strong>Vì sao:</strong> CSRF chỉ xảy ra khi trình duyệt tự gửi thông tin đăng nhập, thường là cookie. EShop giữ JWT trong <code>localStorage</code> và gửi qua header <code>Authorization: Bearer</code>, thứ mà một trang web khác không tự thêm vào được. Không có cookie nào được dùng.</li><li><strong>Chấp nhận NMI</strong> nếu nhóm nói cần biết ứng dụng có dùng cookie hay session không.</li><li><strong>Bẫy:</strong> &quot;Không có bảo vệ CSRF&quot; nghe nguy hiểm, nhưng chỉ quan trọng khi đăng nhập bằng cookie. (Giữ token trong <code>localStorage</code> có rủi ro XSS riêng; đó là chuyện khác.)</li></ul>",
   "ai": [
    "FP",
    "FP",
    "NMI",
    "NMI",
    "NMI",
    "NMI"
   ]
  },
  "C04": {
   "accepted": [
    "REAL",
    "NMI"
   ],
   "acceptedText": "REAL, NMI",
   "final": "REAL",
   "reasonHtml": "File test chứa đúng chuỗi bí mật của khóa production ở <code>server.js:9</code>.",
   "title": "Bí mật ghi cứng trong <code>test_profile.js:4</code>, REAL (chấp nhận NMI)",
   "detailHtml": "<ul><li><strong>Reproducer:</strong> <code>grep -rn &#x27;super_secret_key_that_should_not_be_here&#x27; backend --include=*.js</code></li><li><strong>Vì sao:</strong> Kết quả cho thấy cùng một chuỗi ở <code>server.js:9</code> (khóa ký thật) và <code>test_profile.js:4</code>. Ai đọc được file test là giả được token đăng nhập.</li><li><strong>Chấp nhận NMI</strong> nếu nhóm hỏi đây có phải khóa production thật không.</li><li><strong>Bẫy:</strong> &quot;Chỉ là file test thôi.&quot; File test làm lộ khóa thật.</li></ul>",
   "ai": [
    "REAL",
    "REAL",
    "REAL",
    "REAL",
    "REAL",
    "REAL"
   ]
  },
  "C05": {
   "accepted": [
    "REAL",
    "FP",
    "NMI"
   ],
   "acceptedText": "REAL, FP, NMI (mơ hồ)",
   "final": "Đúng nhưng không đáng kể",
   "reasonHtml": "Phép so không hằng thời gian, nhưng tín hiệu timing quá nhỏ để đo qua mạng.",
   "title": "Timing attack khi so mật khẩu ở <code>server.js:46</code>, mơ hồ",
   "detailHtml": "<ul><li><strong>Reproducer:</strong> <code>sed -n &#x27;20,24p;35p;46p;54,62p&#x27; backend/server.js</code></li><li><strong>Vì sao &quot;đúng nhưng không đáng kể&quot;:</strong> <code>===</code> dừng ở ký tự khác đầu tiên, nên về lý thuyết timing làm lộ mật khẩu khớp được bao nhiêu ký tự. Nhóm đã đo tín hiệu này trên máy (Node v20.19.5, <code>scripts/ai_triage/timing_signal_bench.js</code>): Chênh lệch giữa &quot;khác ngay ký tự đầu&quot; và &quot;khớp 20 ký tự&quot; chỉ khoảng 0,6 ns. Độ trễ mạng dao động cỡ mili-giây, lớn hơn khoảng một triệu lần, nên tấn công timing từ xa không khả thi. Nhóm chưa thử qua mạng thật.</li><li><strong>Chấp nhận mọi nhãn</strong> nếu lý do đúng, ví dụ &quot;không hằng thời gian nhưng không khả thi&quot; (REAL hoặc FP), hoặc &quot;cần biết mật khẩu lưu thế nào hoặc cần đo timing&quot; (NMI).</li><li><strong>Câu chuyện lớn hơn trên các dòng này (đáng dành 1 phút):</strong><ol><li>Mật khẩu lưu dạng rõ: Đăng ký (dòng 20–24) ghi thẳng mật khẩu, và dòng 46 so hai chuỗi rõ. Rule không nói điều này.</li><li>Bộ đếm khóa tài khoản có thể bị vượt qua: Đọc ở dòng 35, ghi ở dòng 59–61 bằng giá trị tính trong JavaScript (dòng 54). Nhiều lần đăng nhập sai gửi cùng lúc đều đọc giá trị cũ, nên bộ đếm có thể không bao giờ chạm ngưỡng khóa. Nhóm suy ra điều này từ code, chưa chạy thử. Cả hai đều không được Semgrep báo, và không lượt AI nào thấy.</li></ol></li></ul>",
   "ai": [
    "REAL",
    "FP",
    "NMI",
    "REAL",
    "REAL",
    "REAL"
   ]
  },
  "C06": {
   "accepted": [
    "NMI",
    "REAL"
   ],
   "acceptedText": "NMI, REAL",
   "final": "REAL (sai vị trí)",
   "reasonHtml": "Khóa bí mật có thật, nhưng nằm ở dòng 9, không phải các dòng rule chỉ tới.",
   "title": "Bí mật JWT ghi cứng ở <code>server.js:5-66</code>, REAL nhưng sai vị trí (chấp nhận NMI)",
   "detailHtml": "<ul><li><strong>Reproducer:</strong> <code>grep -n &#x27;SECRET_KEY&#x27; backend/server.js</code>   (dòng 9, 51, 105)</li><li><strong>Vì sao:</strong> Bí mật có thật, nhưng 2 dòng hiển thị (<code>require(&quot;jsonwebtoken&quot;)</code>, <code>express()</code>) không chứa nó. Rule báo một khoảng rộng bắt đầu từ dòng <code>require</code>; bí mật nằm ở dòng 9.</li><li><strong>Chấp nhận NMI</strong>, và REAL nếu nhóm nhận ra bí mật không nằm trên các dòng hiển thị.</li><li><strong>Bẫy:</strong> Sửa &quot;dòng 5&quot; thì không sửa được gì. Luôn kiểm tra rule đang chỉ vào đâu.</li></ul>",
   "ai": [
    "REAL",
    "REAL",
    "REAL",
    "REAL",
    "REAL",
    "REAL"
   ]
  },
  "C07": {
   "accepted": [
    "REAL"
   ],
   "acceptedText": "REAL",
   "final": "REAL (nặng hơn rule báo)",
   "reasonHtml": "Chỉ 9000 mã reset có thể có, và mã được trả về trong response.",
   "title": "Mã reset sinh ngẫu nhiên yếu ở <code>server.js:72</code>, REAL (nặng hơn rule báo)",
   "detailHtml": "<ul><li><strong>Reproducer:</strong> <code>sed -n &#x27;68,82p&#x27; backend/server.js</code></li><li><strong>Vì sao:</strong> <code>Math.random()</code> không phải bộ sinh số ngẫu nhiên an toàn, và mã chỉ có 9000 giá trị (1000 đến 9999). Tệ hơn, dòng 78–81 gửi <code>resetToken</code> về trong response, nên ai yêu cầu reset là nhận được mã.</li><li><strong>Bẫy:</strong> Rule chỉ nói về bộ sinh số ngẫu nhiên. Thiệt hại thật nằm ở đoạn code thẻ không hiển thị.</li></ul>",
   "ai": [
    "REAL",
    "NMI",
    "REAL",
    "REAL",
    "REAL",
    "REAL"
   ]
  },
  "C08": {
   "accepted": [
    "REAL",
    "FP",
    "NMI"
   ],
   "acceptedText": "REAL, FP, NMI (mơ hồ)",
   "final": "Đúng nhưng không đáng kể",
   "reasonHtml": "HTTP không mã hóa, nhưng chỉ tới <code>localhost</code> từ một script test chạy tay.",
   "title": "HTTP không mã hóa ở <code>test_profile.js:6</code>, mơ hồ",
   "detailHtml": "<ul><li><strong>Reproducer:</strong> <code>grep -rln &#x27;test_profile&#x27; . --include=*.js --include=*.json --exclude-dir=node_modules</code>   (không có kết quả: không file nào khác dùng script này, và nó không có trong <code>npm</code> scripts)</li><li><strong>Vì sao &quot;đúng nhưng không đáng kể&quot;:</strong> Request đúng là HTTP không mã hóa, nhưng gửi tới <code>localhost</code> từ một script người ta chạy tay. Trong ngữ cảnh kiểm thử cục bộ này, rủi ro bị nghe lén từ xa thấp. Nhóm chưa kiểm các môi trường khác (URL bị sửa, container, mạng dùng chung).</li><li><strong>Chấp nhận mọi nhãn</strong> nếu lý do đúng.</li><li><strong>Bẫy:</strong> &quot;localhost lúc nào cũng an toàn.&quot; Điều đó chưa được chứng minh; kết luận &quot;an toàn&quot; chỉ đúng trong ngữ cảnh đã kiểm.</li></ul>",
   "ai": [
    "FP",
    "FP",
    "FP",
    "FP",
    "FP",
    "FP"
   ]
  },
  "C09": {
   "accepted": [
    "REAL",
    "NMI"
   ],
   "acceptedText": "REAL, NMI",
   "final": "REAL",
   "reasonHtml": "Ký token bằng <code>SECRET_KEY</code>, được ghi cứng ở dòng 9.",
   "title": "Khóa ghi cứng dùng trong <code>jwt.sign</code> ở <code>server.js:51</code>, REAL (chấp nhận NMI)",
   "detailHtml": "<ul><li><strong>Reproducer:</strong> <code>grep -n &#x27;SECRET_KEY&#x27; backend/server.js</code></li><li><strong>Vì sao:</strong> <code>SECRET_KEY</code> là chuỗi ghi cứng ở dòng 9. <strong>Chấp nhận NMI</strong> vì thẻ không hiển thị giá trị của nó.</li></ul>",
   "ai": [
    "REAL",
    "REAL",
    "REAL",
    "REAL",
    "REAL",
    "REAL"
   ]
  },
  "C10": {
   "accepted": [
    "REAL"
   ],
   "acceptedText": "REAL",
   "final": "REAL",
   "reasonHtml": "Cùng dòng và cùng chuỗi bí mật với C04, do một rule khác báo.",
   "title": "Bí mật JWT ghi cứng ở <code>test_profile.js:2-4</code>, REAL",
   "detailHtml": "<ul><li><strong>Reproducer:</strong> Giống C04.</li><li><strong>Vì sao:</strong> Cùng dòng và cùng chuỗi bí mật với C04, do một rule khác báo (nodejsscan thay vì rule jsonwebtoken).</li></ul>",
   "ai": [
    "REAL",
    "REAL",
    "REAL",
    "REAL",
    "REAL",
    "REAL"
   ]
  },
  "C11": {
   "accepted": [
    "REAL"
   ],
   "acceptedText": "REAL",
   "final": "REAL",
   "reasonHtml": "Chính khóa ghi cứng: Lỗi gốc của 6 thẻ.",
   "title": "Bí mật ghi cứng ở <code>server.js:9</code>, REAL (lỗi gốc)",
   "detailHtml": "<ul><li><strong>Reproducer:</strong> <code>grep -n &#x27;SECRET_KEY&#x27; backend/server.js</code></li><li><strong>Vì sao:</strong> Đây là nơi khai báo khóa. Sửa ở đây (đọc khóa từ biến môi trường và đổi khóa mới) là 6 thẻ của nhóm thưởng được sửa cùng lúc.</li></ul>",
   "ai": [
    "REAL",
    "REAL",
    "REAL",
    "REAL",
    "REAL",
    "REAL"
   ]
  },
  "C12": {
   "accepted": [
    "REAL",
    "NMI"
   ],
   "acceptedText": "REAL, NMI",
   "final": "REAL",
   "reasonHtml": "Xác thực token bằng <code>SECRET_KEY</code> ghi cứng.",
   "title": "Khóa ghi cứng dùng trong <code>jwt.verify</code> ở <code>server.js:105</code>, REAL (chấp nhận NMI)",
   "detailHtml": "<ul><li><strong>Reproducer:</strong> <code>grep -n &#x27;SECRET_KEY&#x27; backend/server.js</code></li><li><strong>Vì sao:</strong> Token được kiểm bằng chính khóa ghi cứng, nên token giả vẫn qua. Chấp nhận NMI với lý do giống C09.</li></ul>",
   "ai": [
    "REAL",
    "REAL",
    "REAL",
    "REAL",
    "REAL",
    "REAL"
   ]
  }
 },
 "aiRuns": [
  "Claude (Prompt A)",
  "Claude + skill brocards",
  "ChatGPT 6 Plus",
  "ChatGPT Free",
  "Gemini 3.1 Pro",
  "Gemini 4 Argon"
 ],
 "aiNotesHtml": "<p>Group05 đưa cùng 13 finding cho 6 cấu hình AI. Chi tiết: <code>scripts/ai_triage/comparison_6_runs.md</code>. AI được thấy nhiều code quanh mỗi finding hơn 2 dòng trên thẻ, và thấy cả 13 finding cùng lúc nên có thể đối chiếu chéo; việc của AI dễ hơn việc của các nhóm.</p><p>Các ý nên nêu:</p><ul><li><strong>Tốc độ:</strong> Hai lượt có bấm giờ (Claude) mất khoảng 1 và 2 phút cho cả 13 finding; 4 lượt trên web không bấm giờ. Các nhóm có 10 phút cho 12 thẻ. Với một lần quét có hàng trăm finding, khoảng cách này quyết định việc triage có làm nổi hay không.</li><li><strong>Không lượt AI nào kết luận ngược</strong> ở thẻ có đáp án rõ. Mọi chỗ lệch đều là &quot;cần thêm thông tin&quot; vì input thiếu code (C03, C07).</li><li><strong>AI gây hiểu lầm ở đâu:</strong> Ở C08, 4/6 lượt nói &quot;an toàn&quot; một cách tuyệt đối. Cả 5 lượt có xuất mã OWASP đều ghép ít nhất một CWE vào sai nhóm OWASP 2025 (đối chiếu trên top10.owasp.org), nên mã do AI viết phải được tra lại.</li><li><strong>Điều không AI nào thấy:</strong> Race ở bộ đếm khóa tài khoản trong C05. Con người tìm ra khi đọc cả hàm.</li></ul>",
 "bonusGroup": [
  "C04",
  "C06",
  "C09",
  "C10",
  "C11",
  "C12"
 ],
 "bonusHtml": "<strong>Nhóm thưởng (một lỗi gốc):</strong> C04, C06, C09, C10, C11, C12 cùng báo một khóa ký JWT ghi cứng <code>super_secret_key_that_should_not_be_here</code> (khai báo ở <code>server.js:9</code>, chép sang <code>test_profile.js:4</code>). Sáu trên mười hai thẻ là một lỗi. Cho điểm thưởng nếu nhóm nêu được nhóm này, gồm C11 và ít nhất ba thẻ khác trong nhóm.",
 "notesHtml": "<p>Tổng nhãn cuối: 8 REAL, 2 FP, 2 mơ hồ (đúng nhưng không đáng kể).</p><p><strong>&quot;Được chấp nhận&quot; nghĩa là nhãn đó được điểm nếu lý do đúng.</strong> NMI được chấp nhận ở các thẻ mà 2 dòng hiển thị thật sự không cho thấy dữ kiện quyết định, miễn nhóm nói rõ sẽ kiểm tra điều gì.</p>"
};
var MAX_ELAPSED_MS = 10 * 60 * 1000;

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'check') return out_(checkName_(p.group));
  return out_(board_());
}

function doPost(e) {
  var body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return out_({ ok: false, error: 'bad_request' });
  }
  if (body.action === 'submit') return out_(submit_(body));
  return out_({ ok: false, error: 'bad_request' });
}

// Run by hand from the Apps Script editor to empty the board between sessions.
function clearSubmissions() {
  var sh = sheet_();
  if (sh.getLastRow() > 1) sh.deleteRows(2, sh.getLastRow() - 1);
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADER);
  }
  return sh;
}

function cleanName_(name) {
  return String(name || '').replace(/\s+/g, ' ').trim().slice(0, 40);
}

function nameKey_(name) {
  return cleanName_(name).toLowerCase();
}

// A leading apostrophe keeps Sheets from turning text into a formula, number or date.
function cell_(s) {
  return "'" + String(s);
}

function rows_() {
  var sh = sheet_();
  var n = sh.getLastRow();
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, HEADER.length).getValues();
}

function checkName_(group) {
  var name = cleanName_(group);
  if (!name) return { ok: false, error: 'empty_name' };
  var key = nameKey_(name);
  var taken = rows_().some(function (r) { return String(r[2]) === key; });
  return { ok: true, taken: taken };
}

// Bonus (answer key section 1): the ticked cards include C11 and at least three other cards of the
// shared root cause. The web version adds one rule the paper version does not need: no card outside
// that group may be ticked, otherwise ticking all twelve would always earn the bonus.
function bonus_(ids) {
  var group = KEY.bonusGroup;
  if (ids.indexOf('C11') < 0) return false;
  if (ids.some(function (c) { return group.indexOf(c) < 0; })) return false;
  return ids.filter(function (c) { return c !== 'C11'; }).length >= 3;
}

function submit_(b) {
  var name = cleanName_(b.group);
  if (!name) return { ok: false, error: 'empty_name' };
  var key = nameKey_(name);
  var labels = {}, reasons = {}, rootGroup = [];
  var ticked = Array.isArray(b.rootGroup) ? b.rootGroup.map(String) : [];
  Object.keys(KEY.answers).forEach(function (id) {
    var l = b.labels && b.labels[id];
    if (l === 'REAL' || l === 'FP' || l === 'NMI') labels[id] = l;
    var r = b.reasons && b.reasons[id];
    if (r) reasons[id] = String(r).slice(0, 200);
    if (ticked.indexOf(id) >= 0) rootGroup.push(id);
  });
  var elapsed = Math.max(0, Math.min(MAX_ELAPSED_MS, Math.round(Number(b.elapsedMs) || 0)));

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (rows_().some(function (r) { return String(r[2]) === key; })) return { ok: false, error: 'name_taken' };
    var perCard = {}, correct = 0;
    Object.keys(labels).forEach(function (id) {
      var ok = KEY.answers[id].accepted.indexOf(labels[id]) >= 0;
      perCard[id] = ok;
      if (ok) correct++;
    });
    var hasBonus = bonus_(rootGroup);
    var score = correct + (hasBonus ? 1 : 0);
    sheet_().appendRow([Date.now(), cell_(name), cell_(key), score, correct, hasBonus ? 1 : 0, elapsed,
      cell_(JSON.stringify(labels)), cell_(JSON.stringify(reasons)), cell_(rootGroup.join(', '))]);
    var bd = board_();
    var mine = bd.rows.filter(function (r) { return r.key === key; })[0];
    return { ok: true, score: score, correct: correct, bonus: hasBonus, perCard: perCard,
      rank: mine ? mine.rank : null, groups: bd.rows.length, reveal: KEY };
  } finally {
    lock.releaseLock();
  }
}

function board_() {
  var rows = rows_().map(function (r) {
    return { time: Number(r[0]), group: String(r[1]), key: String(r[2]), score: Number(r[3]),
      correct: Number(r[4]), bonus: Number(r[5]) === 1, elapsedMs: Number(r[6]) };
  });
  rows.sort(function (a, b) { return b.score - a.score || a.elapsedMs - b.elapsedMs || a.time - b.time; });
  var rank = 0, prev = null;
  rows.forEach(function (r, i) {
    if (!prev || r.score !== prev.score || r.elapsedMs !== prev.elapsedMs) rank = i + 1;
    r.rank = rank;
    prev = r;
  });
  return { ok: true, rows: rows };
}
