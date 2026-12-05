import { isValidPhoneNumber } from "libphonenumber-js";

// Simple email check: something@something.something
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Checks the contact form values. Used in the browser (NotifyForm) and on the server (/api/contact),
// so both always follow the same rules. Returns an object with one message per wrong field
// (empty object = everything is valid).
export function validateContact({ fullName, phoneNumber, email }) {
  const errors = {};

  if (typeof fullName !== "string" || fullName.trim().length < 2) {
    errors.fullName = "Please enter your name.";
  }

  // Phone: checked against the rules of the selected country by the phone package
  if (!phoneNumber) {
    errors.phoneNumber = "Please select your country and enter your phone number.";
  } else if (typeof phoneNumber !== "string" || !isValidPhoneNumber(phoneNumber)) {
    errors.phoneNumber = "Please enter a valid phone number for the selected country.";
  }

  if (typeof email !== "string" || !EMAIL_PATTERN.test(email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  return errors;
}
