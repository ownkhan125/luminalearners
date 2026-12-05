// Button: main call-to-action. Look = .button / .button-secondary (styles/components.css),
// spacing and alignment = Tailwind. variant: "primary" (default) or "secondary".
// With href it renders as a link (navigation), otherwise a real button (action).
export default function Button({ children, type = "button", onClick, href, variant = "primary", disabled = false }) {
  const className = `button ${variant === "secondary" ? "button-secondary" : ""} inline-flex items-center justify-center gap-2 px-6 py-3`;

  // Navigation: render a link
  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  // Action: render a real button
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={className}>
      {children}
    </button>
  );
}
