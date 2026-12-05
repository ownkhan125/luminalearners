// Footer: brand name and a short copyright note.
export default function Footer() {
  return (
    <footer className="site-footer w-full">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-8 md:flex-row md:justify-between">
        <p className="text-small">Lumina Learners</p>
        <p className="text-small text-muted">All rights reserved.</p>
      </div>
    </footer>
  );
}
