// FormField: one labelled input with an optional error message under it.
// Look = .form-label / .input / .form-error (styles/components.css), spacing = Tailwind.
export default function FormField({ id, label, type = "text", value, onChange, error, autoComplete, autoFocus = false }) {
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="form-label">
        {label}
      </label>

      {/* Input: linked to its error text so screen readers read both */}
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? errorId : undefined}
        className="input w-full px-4 py-3"
      />

      {/* Error message: only shown when the field is invalid */}
      {error && (
        <p id={errorId} className="form-error">
          {error}
        </p>
      )}
    </div>
  );
}
