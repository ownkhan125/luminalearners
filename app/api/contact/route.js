import { validateContact } from "@/lib/contact-validation";
import { saveContactToSheet } from "@/lib/google-sheets";

// POST /api/contact: receives the contact form, checks it again and saves it to Google Sheets.
// Answers { ok: true } on success, or { ok: false, error } with status 400 (bad data) or 500 (saving failed).
export async function POST(request) {
  // Read the JSON body; anything that is not JSON is bad data
  let formValues;
  try {
    formValues = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const { fullName, phoneNumber, email, website } = formValues;

  // Spam trap: real people never see the hidden "website" field, so only bots fill it.
  // Pretend it worked so the bot does not try again, but save nothing.
  if (website) {
    return Response.json({ ok: true });
  }

  // Check again on the server: the browser check can be skipped by sending data directly
  const errors = validateContact({ fullName, phoneNumber, email });
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, error: "Please check the form fields." }, { status: 400 });
  }

  try {
    await saveContactToSheet({ fullName: fullName.trim(), phoneNumber, email: email.trim() });
  } catch (error) {
    // Details go to the server log only; the visitor gets a simple message
    console.error("Saving contact to Google Sheets failed:", error);
    return Response.json({ ok: false, error: "Something went wrong. Please try again." }, { status: 500 });
  }

  return Response.json({ ok: true });
}
