/**
 * Digital Avasa — log website enquiries to a Google Sheet.
 *
 * Setup (about 10 minutes):
 * 1. Create a Google Sheet named "Digital Avasa Leads".
 * 2. Extensions → Apps Script. Paste this file and save.
 * 3. (Optional) Project Settings → Script properties → add WEBHOOK_SECRET with any random value,
 *    and set the same value as ENQUIRY_WEBHOOK_SECRET on the website.
 * 4. Deploy → New deployment → type "Web app" → Execute as: Me → Who has access: Anyone → Deploy.
 * 5. Copy the Web app URL into the website's ENQUIRY_WEBHOOK_URL environment variable and redeploy.
 *
 * Studio and Academy leads go to separate tabs.
 * Note: Apps Script web apps can't read request headers, so the secret is checked from a query
 * parameter instead. Append ?secret=YOUR_SECRET to the URL you paste into ENQUIRY_WEBHOOK_URL.
 */
function doPost(e) {
  var secret = PropertiesService.getScriptProperties().getProperty('WEBHOOK_SECRET');
  if (secret && (!e.parameter || e.parameter.secret !== secret)) {
    return ContentService.createTextOutput('forbidden');
  }
  var lead = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tabName = lead.mode === 'studio' ? 'Studio leads' : 'Academy leads';
  var sheet = ss.getSheetByName(tabName) || ss.insertSheet(tabName);
  var d = lead.data || {};
  var cols = ['receivedAt', 'label', 'name', 'whatsapp', 'email', 'business', 'service', 'website', 'budget',
              'profile', 'programme', 'city', 'preferredTime', 'description', 'message', 'question', 'page', 'status'];
  if (sheet.getLastRow() === 0) sheet.appendRow(cols);
  var row = cols.map(function (c) {
    if (c === 'receivedAt' || c === 'label' || c === 'page') return lead[c] || '';
    if (c === 'status') return 'New';
    return d[c] || '';
  });
  sheet.appendRow(row);
  return ContentService.createTextOutput('ok');
}
