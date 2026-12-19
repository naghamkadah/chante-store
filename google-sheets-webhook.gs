/**
 * Google Apps Script — CHANTÉ Storefront -> Google Sheets Order Logger
 *
 * Setup (takes 30 seconds):
 * 1. Open your Google Sheet: https://docs.google.com/spreadsheets/d/1vPjjGvoMHQhcc4Neg0adtyrfvvGuVGTrgBh5QKwBoTQ/edit
 * 2. Click Extensions -> Apps Script
 * 3. Paste this entire code, save, and click Deploy -> New deployment -> Web app
 * 4. Set "Execute as": Me, and "Who has access": Anyone
 * 5. Copy the Web App URL and paste it into js/data.js -> STORE_CONFIG.googleSheetsWebhookUrl
 */
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Orders');
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.orderId || '',
      data.date || new Date().toISOString(),
      data.customerName || '',
      data.phone || '',
      data.city || '',
      data.address || '',
      data.paymentMethod || '',
      data.items || '',
      Number(data.itemsCount || 0),
      Number(data.totalAmount || 0),
      data.currency || 'USD',
      data.language || 'en'
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
