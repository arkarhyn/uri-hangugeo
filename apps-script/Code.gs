/**
 * 우리 한국어 progress log.
 *
 * Setup (once): open a new Google Sheet, Extensions > Apps Script, replace the
 * contents of Code.gs with this file, save, then Deploy > New deployment >
 * type "Web app", Execute as "Me", Who has access "Anyone". Copy the /exec URL
 * into SHEET_URL in the site's app.js.
 * After editing this file later: Deploy > Manage deployments > Edit >
 * Version "New version". That keeps the same /exec URL.
 *
 * The site POSTs finished activities here (who, activity, item, score, event id)
 * and reads them back with GET for the Progress page. It stores only the name
 * typed on the site and the scores.
 *
 * The /exec URL is public, so everything a request sends is untrusted:
 * - text that a spreadsheet would read as a formula is stored as plain text;
 * - only known activities and items are accepted;
 * - names, batch size and request size are capped;
 * - each event carries an id, and an id already in the sheet is skipped, so a
 *   retry from the site never adds a row twice.
 *
 * Saved sentences ("My sentences", roadmap 3.5) arrive as events of kind "mine"
 * with item "save" or "drop" and the sentence itself (key, ko, ban, en, src).
 * They go to their own tab, Saved, one row per save or removal; the site works
 * out each person's current list from the latest row per sentence.
 */
const TAB = "Log";
const HEAD = ["When", "Who", "Activity", "Item", "Right", "Total", "Percent", "Id"];
const SAVED_TAB = "Saved";
const SAVED_HEAD = ["When", "Who", "Act", "Key", "Korean", "Banmal", "English", "Lesson", "Id"];
const KEY_RE = /^[0-9a-z]{4,12}$/;
const HANGUL_RE = /[가-힣]/;
const MAX_KO = 200, MAX_EN = 300;

// Lesson ids are checked by shape, so adding a lesson file to the site needs no
// script update. Keep the fixed lists in step with GYM_MODES in app.js.
const LESSON_RE = /^[a-z][a-z0-9-]{1,23}$/;
const ITEMS = {
  review: ["mixed"],
  gym: ["sino", "native", "time", "count", "money", "date", "phone", "mix"]
};
function itemOk_(kind, item) {
  if (kind === "lesson" || kind === "slides") return LESSON_RE.test(item);
  return Object.prototype.hasOwnProperty.call(ITEMS, kind) && ITEMS[kind].indexOf(item) >= 0;
}
const MAX_BODY = 50000;   // characters per request
const MAX_EVENTS = 200;   // events per request
const MAX_NAME = 30;
const ID_RE = /^[A-Za-z0-9_-]{8,40}$/;

function tab_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(TAB);
  if (!sh) {
    sh = ss.insertSheet(TAB);
    sh.appendRow(HEAD);
    sh.setFrozenRows(1);
    sh.getRange("G:G").setNumberFormat("0%");
  } else if (sh.getLastColumn() < HEAD.length) {
    sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]); // older sheet: add the Id header
  }
  return sh;
}

function savedTab_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SAVED_TAB);
  if (!sh) {
    sh = ss.insertSheet(SAVED_TAB);
    sh.appendRow(SAVED_HEAD);
    sh.setFrozenRows(1);
  }
  return sh;
}

// A saved sentence, or null if it isn't one. A removal needs only the key.
function savedRow_(ev, who, when, id) {
  const act = String(ev.item || "");
  const key = String(ev.key || "");
  if ((act !== "save" && act !== "drop") || !KEY_RE.test(key)) return null;
  const clip = function (v, n) { return String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, n); };
  const ko = clip(ev.ko, MAX_KO), ban = clip(ev.ban, MAX_KO), en = clip(ev.en, MAX_EN);
  const src = String(ev.src || "");
  if (act === "save" && !HANGUL_RE.test(ko)) return null;
  if (ban && !HANGUL_RE.test(ban)) return null;
  return [when, plain_(who), act, key, plain_(ko), plain_(ban), plain_(en), LESSON_RE.test(src) ? src : "", id];
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// A leading apostrophe makes Sheets store the text as-is, never as a formula.
function plain_(s) {
  s = String(s == null ? "" : s).replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function num_(v) {
  const n = Math.round(Number(v));
  return isFinite(n) ? Math.max(0, Math.min(999, n)) : 0;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  let locked = false;
  try {
    const raw = e && e.postData ? String(e.postData.contents || "") : "";
    if (!raw || raw.length > MAX_BODY) return json_({ ok: false, error: "size" });
    const body = JSON.parse(raw);
    const events = Array.isArray(body.events) ? body.events.slice(0, MAX_EVENTS) : [];

    lock.waitLock(10000);
    locked = true;
    const sh = tab_(), sv = savedTab_();
    const last = sh.getLastRow(), svLast = sv.getLastRow();
    const seen = {};
    if (last > 1) {
      sh.getRange(2, 8, last - 1, 1).getValues().forEach(function (r) { if (r[0]) seen[String(r[0])] = true; });
    }
    if (svLast > 1) {
      sv.getRange(2, SAVED_HEAD.length, svLast - 1, 1).getValues().forEach(function (r) { if (r[0]) seen[String(r[0])] = true; });
    }

    const now = Date.now();
    const rows = [], saved = [], done = [];
    let skipped = 0;
    events.forEach(function (ev) {
      ev = ev || {};
      const id = String(ev.id || "");
      if (!ID_RE.test(id)) { skipped++; return; }      // no usable id: can't be acknowledged
      done.push(id);                                    // saved, duplicate or invalid: the site may drop it
      if (seen[id]) return;
      const kind = String(ev.kind || "");
      const item = String(ev.item || "");
      const who = String(ev.who || "").replace(/\s+/g, " ").trim().slice(0, MAX_NAME);
      const at = Number(ev.at);
      const when = at > 1.7e12 && at < now + 864e5 ? new Date(at) : new Date();
      if (kind === "mine") {
        const row = who ? savedRow_(ev, who, when, id) : null;
        if (!row) { skipped++; return; }
        saved.push(row); seen[id] = true;
        return;
      }
      if (!who || !itemOk_(kind, item)) { skipped++; return; }
      const right = num_(ev.right), total = num_(ev.total);
      rows.push([when, plain_(who), kind, item, right, total, total ? right / total : "", id]);
      seen[id] = true;
    });
    if (rows.length) sh.getRange(last + 1, 1, rows.length, HEAD.length).setValues(rows);
    if (saved.length) sv.getRange(svLast + 1, 1, saved.length, SAVED_HEAD.length).setValues(saved);
    return json_({ ok: true, added: rows.length + saved.length, skipped: skipped, done: done });
  } catch (err) {
    return json_({ ok: false, error: "bad request" });
  } finally {
    if (locked) lock.releaseLock();
  }
}

function doGet() {
  const sh = tab_();
  const n = sh.getLastRow() - 1;
  const values = n > 0 ? sh.getRange(2, 1, n, 6).getValues() : [];
  const rows = values.map(function (r) {
    return {
      when: r[0] instanceof Date ? r[0].toISOString() : String(r[0]),
      who: String(r[1]), kind: String(r[2]), item: String(r[3]), right: Number(r[4]) || 0, total: Number(r[5]) || 0
    };
  });
  const sv = savedTab_();
  const m = sv.getLastRow() - 1;
  const saved = (m > 0 ? sv.getRange(2, 1, m, 8).getValues() : []).map(function (r) {
    const t = function (v) { return String(v).replace(/^'/, ""); };
    return {
      when: r[0] instanceof Date ? r[0].toISOString() : String(r[0]),
      who: t(r[1]), act: String(r[2]), key: String(r[3]), ko: t(r[4]), ban: t(r[5]), en: t(r[6]), src: String(r[7])
    };
  });
  return json_({ rows: rows, saved: saved });
}
