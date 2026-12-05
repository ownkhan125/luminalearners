// Public site layout: wraps every page inside app/(site)/. The "(site)" folder name is not part of the URL.
// Navbar and Footer are hidden while the site shows the coming soon screen.
// To bring them back: import Navbar and Footer from "@/components/layout/" and render them around {children}.
export default function SiteLayout({ children }) {
  return <>{children}</>;
}
