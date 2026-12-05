// Card: container for any content. Look = .card (styles/components.css), spacing = Tailwind.
export default function Card({ children }) {
  return <div className="card p-6 md:p-8">{children}</div>;
}
