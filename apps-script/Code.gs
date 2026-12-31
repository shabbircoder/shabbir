// Paste this in your Google Sheet: Extensions > Apps Script. Then:
// 1) Project Settings > Script properties > add SECRET = any long random text (same value as SHEET_SECRET in Vercel)
// 2) Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone > Deploy
// 3) Copy the Web app URL into Vercel as SHEET_WEBHOOK_URL
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty('SECRET');
    if (!secret || d.secret !== secret) return out({ ok: false, error: 'unauthorized' });
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sh.getLastRow() === 0) sh.appendRow(['Time (IST)', 'Name', 'Requirement', 'Budget', 'Meeting', 'Contact']);
    sh.appendRow([Utilities.formatDate(new Date(), 'Asia/Calcutta', 'yyyy-MM-dd HH:mm'), d.name, d.requirement, d.budget, d.meeting, d.contact]);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}
function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
