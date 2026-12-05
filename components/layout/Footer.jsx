// Footer: small dark bar with the contact email and phone number.
// Plain text (not links) so visitors can select and copy it.
// Look = .site-footer / .footer-contact (styles/components.css), layout = Tailwind.
export default function Footer() {
  return (
    <footer className="site-footer w-full">
      {/* Contact details: stacked on mobile, side by side from tablet up */}
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-4 py-6 md:flex-row md:justify-center md:gap-10">
        <p className="footer-contact inline-flex items-center gap-2">
          {/* Mail icon */}
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          info@luminalearners.com
        </p>

        <p className="footer-contact inline-flex items-center gap-2">
          {/* Phone icon */}
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
          </svg>
          +92 3333 586462
        </p>
      </div>
    </footer>
  );
}
