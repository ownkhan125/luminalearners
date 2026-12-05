"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";

// Simple email check: something@something.something
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Contact form: name + phone (with country select) + email, checked in the browser. UI only for now: nothing is sent or saved.
export default function NotifyForm({ onClose }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  // Phone number in international format (e.g. "+923001234567"), undefined while empty
  const [phoneNumber, setPhoneNumber] = useState();
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Check all fields; show errors or the success message
  function handleNotifySubmit(event) {
    event.preventDefault();

    const newErrors = {};
    if (fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your name.";
    }
    // Phone: checked against the rules of the selected country by the phone package
    if (!phoneNumber) {
      newErrors.phoneNumber = "Please select your country and enter your phone number.";
    } else if (!isValidPhoneNumber(phoneNumber)) {
      newErrors.phoneNumber = "Please enter a valid phone number for the selected country.";
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setIsSubmitted(true);
    }
  }

  // Success: thank-you message and a close button
  if (isSubmitted) {
    return (
      <div className="flex flex-col items-start gap-6" role="status">
        <p className="form-success">Thank you! We will get in touch with you soon.</p>
        <Button onClick={onClose}>Close</Button>
      </div>
    );
  }

  return (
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
          Phone number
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

      {/* Submit button */}
      <div className="mt-2">
        <Button type="submit">Send</Button>
      </div>
    </form>
  );
}
