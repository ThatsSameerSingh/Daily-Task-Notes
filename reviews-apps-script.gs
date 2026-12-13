// Paste this into Extensions > Apps Script of your Google Sheet (see README.txt).
// Row 1 of the sheet: Time | Rating | Comment | Tasks | Done | Device
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var rating = Number(d.rating);
    if (!(rating >= 1 && rating <= 5)) return ContentService.createTextOutput('ignored');
    SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([
      new Date(),
      rating,
      String(d.comment || '').slice(0, 1000),
      Number(d.tasks) || 0,
      Number(d.done) || 0,
      String(d.ua || '').slice(0, 120)
    ]);
  } catch (err) {}
  return ContentService.createTextOutput('ok');
}
