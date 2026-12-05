"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import PhoneInput from "react-phone-number-input";
import { validateContact } from "@/lib/contact-validation";

// Contact form: name + phone (with country select) + email.
// Checked in the browser, then sent to /api/contact, which saves it to Google Sheets.
export default function NotifyForm({ onClose }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  // Phone number in international format (e.g. "+923001234567"), undefined while empty
  const [phoneNumber, setPhoneNumber] = useState();
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Check all fields, then send them to the server; show errors or the success message
  async function handleNotifySubmit(event) {
    event.preventDefault();
    setSubmitError("");

    const newErrors = validateContact({ fullName, phoneNumber, email });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // Hidden spam-trap field: empty for real people (see the JSX below)
    const website = event.currentTarget.elements.website.value;

    setIsSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, phoneNumber, email, website }),
      });
      const result = await response.json();

      if (result.ok) {
        setIsSubmitted(true);
      } else {
        setSubmitError(result.error || "Something went wrong. Please try again.");
      }
    } catch {
      // No internet or the server did not answer
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setIsSending(false);
    }
  }

  // Success: title, thank-you message and a close button.
  // The title keeps id="notify-modal-title" because the modal uses it as its accessible name.
  if (isSubmitted) {
    return (
      <div role="status">
        <h2 id="notify-modal-title" className="modal-title mb-6 pr-10">
          Success
        </h2>
        <div className="flex flex-col items-start gap-6">
          <p className="form-success">Thank you! We will get in touch with you soon.</p>
          <Button onClick={onClose}>Close</Button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Title (id used by the modal as its accessible name) */}
      <h2 id="notify-modal-title" className="modal-title mb-6 pr-10">
        Get In Touch
      </h2>

      <form onSubmit={handleNotifySubmit} noValidate className="flex flex-col gap-5">
        <FormField
          id="fullName"
          label="Full name"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          error={errors.fullName}
          autoComplete="name"
          autoFocus
        />

        {/* Phone number with country select (flag + calling code). Look = .phone-input in styles/components.css */}
        <div className="flex flex-col gap-2">
          <label htmlFor="phoneNumber" className="form-label">
            Phone number with country code
          </label>
          <PhoneInput
            id="phoneNumber"
            value={phoneNumber}
            onChange={setPhoneNumber}
            autoComplete="tel"
            aria-invalid={errors.phoneNumber ? "true" : "false"}
            aria-describedby={errors.phoneNumber ? "phoneNumber-error" : undefined}
            className="phone-input gap-3 px-4 py-3"
          />
          {errors.phoneNumber && (
            <p id="phoneNumber-error" className="form-error">
              {errors.phoneNumber}
            </p>
          )}
        </div>

        <FormField
          id="email"
          label="Email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={errors.email}
          autoComplete="email"
        />

        {/* Spam trap: hidden from people and screen readers, only bots fill it in */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {/* Submit button and the error message when sending fails */}
        <div className="mt-2 flex flex-col items-start gap-3">
          <Button type="submit" disabled={isSending}>
            {isSending ? "Sending..." : "Send"}
          </Button>
          {submitError && (
            <p className="form-error" role="alert">
              {submitError}
            </p>
          )}
        </div>
      </form>
    </>
  );
}
