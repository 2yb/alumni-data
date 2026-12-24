// Put this in a NEW, separate Apps Script project (not the form's script)
const SHEET_ID = 'PASTE_SHEET_ID_HERE';

function doPost(e) {
  const rows = SpreadsheetApp.openById(SHEET_ID)
    .getSheetByName('Alumni').getDataRange().getDisplayValues().slice(1);
  return ContentService.createTextOutput(JSON.stringify({ rows }))
    .setMimeType(ContentService.MimeType.JSON);
}
