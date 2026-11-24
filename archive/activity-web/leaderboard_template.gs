// Google Apps Script for the activity leaderboard. Generated into leaderboard.gs by build_web.py:
// edit this template, not leaderboard.gs. The answer key lives only here, so the public page
// cannot reveal it before a group submits.
// Setup steps: archive/activity-web/README.md.

var SHEET_NAME = 'Submissions';
var HEADER = ['time', 'group', 'group_key', 'score', 'correct', 'bonus', 'elapsed_ms', 'labels', 'reasons', 'root_group'];
var KEY = __KEY_JSON__;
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
