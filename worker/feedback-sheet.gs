// Puts feedback from the T-Minus feedback page into this spreadsheet, on a tab called Feedback.
// It lives in the spreadsheet itself: Extensions > Apps Script. Setup is in worker/README.md.

const COLUMNS = ["When", "Kind", "Message", "Contact", "Puzzle", "Status"];

/** Text the sheet shows as it is, and never runs as a formula. */
function plain(value) {
  const text = String(value || "").slice(0, 2000);
  return /^\s*[=+\-@]/.test(text) ? "'" + text : text;
}

/** Google runs this for each message that the game's server sends. It answers "saved" once the row is in. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // one message at a time, so two can't land on the same row
  try {
    const note = JSON.parse(e.postData.contents);
    if (!note.message) return ContentService.createTextOutput("empty");
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName("Feedback") || book.insertSheet("Feedback", 0);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(COLUMNS);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([
      new Date(),
      plain(note.kind),
      plain(note.message),
      plain(note.contact),
      plain(note.puzzle),
      "Received",
    ]);
    SpreadsheetApp.flush();
    return ContentService.createTextOutput("saved");
  } finally {
    lock.releaseLock();
  }
}

/** Shown when the web address is opened in a browser, to check that the script is up. */
function doGet() {
  return ContentService.createTextOutput("The T-Minus feedback script is running.");
}
