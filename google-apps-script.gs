// ─────────────────────────────────────────────────────────────────────────────
// Google Apps Script — Grille d'observation
// Deploy this as a Web App (Execute as: Me, Access: Anyone)
// Then paste the deployment URL into the web app config
// ─────────────────────────────────────────────────────────────────────────────

const SHEET_NAME = 'Observations';

const HEADERS = [
  'Date', 'Lieu / Moment', 'Antécédents', 'Comportement',
  'Personnes concernées', 'Intensité', 'Durée',
  'Réaction de l\'adulte', 'Fonction supposée', 'Commentaires',
  'Enregistré le'
];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    // Create sheet + header row if it doesn't exist
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      const headerRow = sheet.getRange(1, 1, 1, HEADERS.length);
      headerRow.setValues([HEADERS]);
      headerRow.setFontWeight('bold');
      headerRow.setBackground('#2D5BE3');
      headerRow.setFontColor('#FFFFFF');
      sheet.setFrozenRows(1);
      sheet.setColumnWidths(1, HEADERS.length, 160);
    }

    // Append row
    sheet.appendRow([
      data.date || '',
      data.lieu || '',
      data.antecedents || '',
      data.comportement || '',
      data.personnes || '',
      data.intensite || '',
      data.duree || '',
      data.reaction || '',
      data.fonction || '',
      data.commentaires || '',
      data.submittedAt || new Date().toISOString(),
    ]);

    // Alternate row shading
    const lastRow = sheet.getLastRow();
    if (lastRow % 2 === 0) {
      sheet.getRange(lastRow, 1, 1, HEADERS.length).setBackground('#EEF2FD');
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', row: lastRow }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Also handle GET for CORS preflight
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'Grille d\'observation API' }))
    .setMimeType(ContentService.MimeType.JSON);
}
