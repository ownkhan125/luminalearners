// Google Sheets: saves contact form entries through a Google Apps Script web app.
// Server only (used by app/api/contact/route.js), so the URL and the secret never reach the browser.
//
// Needs two variables in .env.local (and in the hosting settings when the site is live):
//   GOOGLE_SHEET_WEBHOOK_URL = the web app URL from Apps Script (Deploy → Web app)
//   GOOGLE_SHEET_SECRET      = the same secret word that is written in the Apps Script code

// Give up if Google does not answer within 10 seconds
const REQUEST_TIMEOUT_MS = 10000;

// Sends one contact entry to the sheet. Throws an error when it could not be saved.
export async function saveContactToSheet({ fullName, phoneNumber, email }) {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEET_SECRET;

  if (!webhookUrl || !secret) {
    throw new Error("GOOGLE_SHEET_WEBHOOK_URL or GOOGLE_SHEET_SECRET is missing in .env.local");
  }

  // Apps Script cannot read request headers, so the secret travels inside the body
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, fullName, phoneNumber, email }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Google Sheets answered with status ${response.status}`);
  }

  // The Apps Script answers { ok: true } when the row was added
  const result = await response.json();
  if (!result.ok) {
    throw new Error(`Google Sheets did not save the row: ${result.error ?? "unknown reason"}`);
  }
}
