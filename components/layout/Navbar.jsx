import Link from "next/link";

// Navbar: brand name on the left, page links on the right (links hidden on mobile for now).
export default function Navbar() {
  return (
    <header className="site-header sticky top-0 z-50 w-full">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        {/* Brand */}
        <Link href="/" className="site-logo">
          Lumina Learners
        </Link>

        {/* Page links: hidden on mobile, shown from tablet up */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/#features" className="nav-link">
            Features
          </Link>
        </div>
      </nav>
    </header>
  );
}
